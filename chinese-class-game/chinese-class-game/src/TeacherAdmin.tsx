import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from './supabase';

type Slot = { enrollment_id: string; class_name: string; student_no: number; student_code: string; display_name: string; is_active: boolean; must_change_pin: boolean };
type Term = { id: number; name: string; is_active: boolean; year_name: string; slots: number };
type PinRow = { r_class: string; r_no: number; r_code: string; r_pin: string };
type Mode = 'empty' | 'copy' | 'promote';

const TERM_NAMES = ['ภาคเรียนที่ 1', 'ภาคเรียนที่ 2', 'ภาคฤดูร้อน'];
const classOrder = (a: string, b: string) => a.localeCompare(b, 'th', { numeric: true });
const fileStamp = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

async function downloadPins(rows: PinRow[], fileName: string) {
  const XLSX = await import('xlsx');
  const wb = XLSX.utils.book_new();
  const byClass = new Map<string, PinRow[]>();
  rows.forEach(r => byClass.set(r.r_class, [...(byClass.get(r.r_class) || []), r]));
  [...byClass.keys()].sort(classOrder).forEach(cls => {
    const data = byClass.get(cls)!.sort((a, b) => a.r_no - b.r_no).map(r => ({ 'ห้อง': r.r_class, 'เลขที่': r.r_no, 'PIN เริ่มต้น': r.r_pin }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data), cls.replace('/', '-'));
  });
  XLSX.writeFile(wb, fileName);
}

export default function TeacherAdmin({ notify }: { notify: (m: string) => void }) {
  const [tab, setTab] = useState<'roster' | 'term' | 'backup'>('roster');
  const [busy, setBusy] = useState(false);
  const [classes, setClasses] = useState<string[]>([]);
  const [cls, setCls] = useState('');
  const [slots, setSlots] = useState<Slot[]>([]);
  const [terms, setTerms] = useState<Term[]>([]);
  const [totals, setTotals] = useState({ all: 0, active: 0 });
  const [defaultPin, setDefaultPin] = useState('123456');
  const [pinMode, setPinMode] = useState<'same' | 'random'>('random');
  const pinValue = pinMode === 'same' ? defaultPin.trim() : '';
  const [fYear, setFYear] = useState(''); const [fTerm, setFTerm] = useState(TERM_NAMES[0]); const [fMode, setFMode] = useState<Mode>('empty');

  const current = terms.find(t => t.is_active);

  const loadClasses = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.from('teacher_classes').select('class_name');
    const list = (data || []).map((r: any) => r.class_name as string).sort(classOrder);
    setClasses(list); setCls(c => c || list[0] || '');
  }, []);
  const loadRoster = useCallback(async (c: string) => {
    if (!supabase || !c) return;
    const { data, error } = await supabase.from('teacher_roster').select('*').eq('class_name', c).order('student_no');
    if (error) notify(error.message); else setSlots((data || []) as Slot[]);
  }, [notify]);
  const loadTerms = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from('teacher_terms').select('*').order('id', { ascending: false });
    if (error) notify(error.message);
    setTerms(((data || []) as any[]).map(t => ({ ...t, slots: Number(t.slots) })));
    const { data: all } = await supabase.from('teacher_roster').select('is_active').limit(5000);
    setTotals({ all: (all || []).length, active: (all || []).filter((r: any) => r.is_active).length });
  }, [notify]);
  const reloadAll = useCallback(async () => { await loadClasses(); await loadTerms(); await loadRoster(cls); }, [loadClasses, loadTerms, loadRoster, cls]);

  useEffect(() => { loadClasses(); loadTerms(); }, [loadClasses, loadTerms]);
  useEffect(() => { loadRoster(cls); }, [cls, loadRoster]);

  // ข้อเสนอภาคเรียนถัดไป
  const suggestion = useMemo(() => {
    const beYear = String(new Date().getFullYear() + 543);
    if (!current) return { year: beYear, term: TERM_NAMES[0], mode: 'empty' as Mode, label: '' };
    const y = Number(current.year_name);
    const isNum = /^\d+$/.test(current.year_name);
    if (current.name.includes('2') && isNum) return { year: String(y + 1), term: TERM_NAMES[0], mode: 'promote' as Mode, label: `ปีการศึกษา ${y + 1} · ${TERM_NAMES[0]} (เลื่อนชั้น)` };
    if (current.name.includes('1')) return { year: current.year_name, term: TERM_NAMES[1], mode: 'copy' as Mode, label: `ปีการศึกษา ${current.year_name} · ${TERM_NAMES[1]}` };
    return { year: current.year_name, term: '', mode: 'copy' as Mode, label: '' };
  }, [current]);
  useEffect(() => { setFYear(suggestion.year); setFTerm(suggestion.term || TERM_NAMES[0]); setFMode(current ? suggestion.mode : 'empty'); }, [suggestion, current]);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try { await fn(); } catch (e: any) { notify(e.message || 'เกิดข้อผิดพลาด'); } finally { setBusy(false); }
  };
  const pinOk = (p: string) => p === '' || /^\d{4,8}$/.test(p);

  /* ---------- นักเรียน / ล็อก ---------- */
  const setRange = (from: number, to: number, active: boolean) => run(async () => {
    const { data, error } = await supabase!.rpc('admin_set_active_range', { p_class_name: cls, p_from: from, p_to: to, p_active: active });
    if (error) throw error;
    notify(`${active ? 'ปลดล็อก' : 'ล็อก'} ${data} คน (${cls} เลขที่ ${from}${to !== from ? `–${to}` : ''})`);
    await loadRoster(cls); await loadTerms();
  });
  const lockRangePrompt = (active: boolean) => {
    const max = slots.length ? slots[slots.length - 1].student_no : 40;
    const f = window.prompt(`${active ? 'ปลดล็อก' : 'ล็อก'}ตั้งแต่เลขที่ (1-${max})`, active ? '1' : '36'); if (f === null) return;
    const t = window.prompt(`ถึงเลขที่ (1-${max})`, String(max)); if (t === null) return;
    const from = Number(f), to = Number(t);
    if (!Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from) { notify('ช่วงเลขที่ไม่ถูกต้อง'); return; }
    if (!window.confirm(`${active ? 'ปลดล็อก' : 'ล็อก'} ${cls} เลขที่ ${from}–${to} ?`)) return;
    setRange(from, to, active);
  };
  const resetPin = (s: Slot) => {
    const p = window.prompt(`รีเซ็ต PIN ของ ${cls} เลขที่ ${s.student_no} (${s.display_name})\nพิมพ์ PIN ใหม่ (ตัวเลข 4-8 หลัก) หรือเว้นว่างให้ระบบสุ่ม\nนักเรียนจะถูกบังคับเปลี่ยน PIN ตอนเข้าครั้งหน้า`, defaultPin);
    if (p === null) return;
    if (!pinOk(p.trim())) { notify('PIN ต้องเป็นตัวเลข 4-8 หลัก'); return; }
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_reset_pin', { p_enrollment_id: s.enrollment_id, p_pin: p.trim() || null });
      if (error) throw error;
      window.prompt(`PIN ใหม่ของ ${cls} เลขที่ ${s.student_no} (คัดลอกแล้วแจ้งนักเรียน — ระบบไม่เก็บ PIN ไว้ดูย้อนหลัง)`, data as string);
      await loadRoster(cls);
    });
  };
  const clearScores = (s: Slot) => {
    if (!window.confirm(`ล้างคะแนนทั้งหมดของ ${cls} เลขที่ ${s.student_no} (${s.display_name}) ?\nชื่อและ PIN ยังอยู่ แต่คะแนนและคำตอบทุกชุดจะหาย กู้คืนไม่ได้`)) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_clear_scores', { p_enrollment_id: s.enrollment_id });
      if (error) throw error;
      notify(`ล้างคะแนนแล้ว (${data} ชุด)`);
    });
  };

  /* ---------- ภาคเรียน ---------- */
  const activate = (id: number) => {
    const t = terms.find(x => x.id === id); if (!t || t.is_active) return;
    if (!window.confirm(`เปลี่ยนภาคเรียนปัจจุบันเป็น "${t.year_name} · ${t.name}" ?\nนักเรียนทุกคนต้องเข้าสู่ระบบใหม่ และจะเห็นข้อมูลของภาคเรียนนั้น`)) return;
    run(async () => { const { error } = await supabase!.rpc('admin_activate_term', { p_term_id: id }); if (error) throw error; notify(`ภาคเรียนปัจจุบัน: ${t.year_name} · ${t.name}`); await reloadAll(); });
  };
  const renameTerm = () => {
    if (!current) return;
    const y = window.prompt('ปีการศึกษา (แก้ได้ เช่น 2569):', current.year_name); if (!y) return;
    const n = window.prompt('ชื่อภาคเรียน (เช่น ภาคเรียนที่ 2):', current.name); if (!n) return;
    run(async () => { const { error } = await supabase!.rpc('admin_rename_term', { p_term_id: current.id, p_year_name: y, p_term_name: n }); if (error) throw error; notify(`แก้เป็น ${y} · ${n} แล้ว`); await reloadAll(); });
  };
  const modeText: Record<Mode, string> = {
    empty: 'เริ่มว่าง ไม่มีนักเรียน (แล้วกด "สร้างช่องนักเรียน" ต่อ)',
    copy: 'คัดลอกนักเรียนจากภาคเรียนปัจจุบัน (ห้อง/เลขที่/ชื่อ/PIN เดิม)',
    promote: 'คัดลอกและเลื่อนชั้น (ม.4→ม.5, ม.5→ม.6, ม.6 จบ + สร้างช่อง ม.4 ใหม่)'
  };
  const openTerm = () => {
    const y = fYear.trim();
    if (!y) { notify('กรุณากรอกปีการศึกษา'); return; }
    if (pinMode === 'same' && !/^\d{4,8}$/.test(pinValue)) { notify('กรอก PIN เริ่มต้นเป็นตัวเลข 4-8 หลัก หรือเลือก "สุ่ม PIN"'); return; }
    const msg = `เปิด "${y} · ${fTerm}" ?\n• ${modeText[fMode]}\n• คะแนนของภาคเรียนใหม่เริ่มนับใหม่ (ภาคเรียนเก่าเก็บไว้ครบ)\n• ทุกคนต้องเข้าสู่ระบบใหม่${fMode !== 'empty' ? '\n\nแนะนำ: กด "สำรองข้อมูล" ก่อน' : ''}`;
    if (!window.confirm(msg)) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_open_term', { p_year_name: y, p_term_name: fTerm, p_mode: fMode, p_pin: pinValue || null });
      if (error) throw error;
      const rows = (data || []) as PinRow[];
      if (rows.length && !pinValue) await downloadPins(rows, `pin-ม4-ใหม่-${y}.xlsx`);
      notify(`เปิด ${y} · ${fTerm} แล้ว${rows.length ? ` และสร้างช่อง ม.4 ใหม่ ${rows.length} คน${pinValue ? ` (PIN เริ่มต้น ${pinValue})` : ' (ดาวน์โหลดรายการ PIN แล้ว)'}` : ''}`);
      await reloadAll();
    });
  };
  const generateAll = () => {
    if (!current) { notify('ยังไม่มีภาคเรียนที่เปิดใช้งาน กรุณาเปิดภาคเรียนก่อน'); return; }
    if (pinMode === 'same' && !/^\d{4,8}$/.test(pinValue)) { notify('กรอก PIN เริ่มต้นเป็นตัวเลข 4-8 หลัก หรือเลือก "สุ่ม PIN"'); return; }
    if (!window.confirm(`สร้างช่องนักเรียนที่ยังขาดในทุกห้อง (ห้องละ 40 คน) ของ ${current.year_name} · ${current.name} ?\n${pinValue ? `ทุกคนใช้ PIN เริ่มต้น ${pinValue} (ต้องเปลี่ยนเองตอนเข้าครั้งแรก)` : 'ระบบสุ่ม PIN ให้คนละ 6 หลัก และดาวน์โหลดเป็น Excel'}`)) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_generate_all', { p_count: 40, p_pin: pinValue || null });
      if (error) throw error;
      const rows = (data || []) as PinRow[];
      if (!rows.length) notify('ทุกห้องมีช่องครบแล้ว ไม่มีช่องใหม่ให้สร้าง');
      else if (pinValue) notify(`สร้างช่องใหม่ ${rows.length} ช่อง PIN เริ่มต้นของทุกคนคือ ${pinValue}`);
      else { await downloadPins(rows, `pin-start-${current.year_name}.xlsx`); notify(`สร้างช่องใหม่ ${rows.length} ช่อง และดาวน์โหลดรายการ PIN แล้ว`); }
      await reloadAll();
    });
  };
  const applyDefaultPin = () => {
    const p = defaultPin.trim();
    if (!/^\d{4,8}$/.test(p)) { notify('กรอก PIN เริ่มต้น (ตัวเลข 4-8 หลัก) ก่อน'); return; }
    if (!window.confirm(`ตั้ง PIN ของ "ทุกคนที่ยังไม่เคยตั้ง PIN เอง" ในภาคเรียนปัจจุบันเป็น ${p} ?\nคนที่เปลี่ยน PIN เองแล้วจะไม่ถูกแตะ`)) return;
    run(async () => { const { data, error } = await supabase!.rpc('admin_set_default_pin', { p_pin: p }); if (error) throw error; notify(`ตั้ง PIN ${p} ให้ ${data} คนแล้ว`); await loadRoster(cls); });
  };

  const randomizePins = () => {
    if (!window.confirm('สุ่ม PIN ใหม่ (คนละ 6 หลัก) ให้ทุกคนที่ยังไม่เคยตั้ง PIN เอง ในภาคเรียนปัจจุบัน แล้วดาวน์โหลดรายการเป็น Excel ?\nคนที่เปลี่ยน PIN เองแล้วจะไม่ถูกแตะ')) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_randomize_pins');
      if (error) throw error;
      const rows = (data || []) as PinRow[];
      if (!rows.length) { notify('ไม่มีคนที่ต้องสุ่ม PIN'); return; }
      await downloadPins(rows, `pin-สุ่มใหม่-${fileStamp()}.xlsx`);
      notify(`สุ่ม PIN ใหม่ให้ ${rows.length} คน และดาวน์โหลดรายการแล้ว`); await loadRoster(cls);
    });
  };
  const addStudents = () => {
    if (!cls) return;
    const c = window.prompt(`เพิ่มนักเรียนต่อท้ายห้อง ${cls} (ต่อจากเลขที่ ${slots.length ? slots[slots.length - 1].student_no : 0})\nจำนวนที่จะเพิ่ม (1-20):`, '1'); if (c === null) return;
    const count = Number(c);
    if (!Number.isInteger(count) || count < 1 || count > 20) { notify('จำนวนต้องเป็น 1-20'); return; }
    const p = window.prompt('PIN เริ่มต้น (ตัวเลข 4-8 หลัก) หรือเว้นว่างให้ระบบสุ่ม 6 หลัก:', pinMode === 'same' ? defaultPin : ''); if (p === null) return;
    if (!pinOk(p.trim())) { notify('PIN ต้องเป็นตัวเลข 4-8 หลัก'); return; }
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_add_students', { p_class_name: cls, p_count: count, p_pin: p.trim() || null });
      if (error) throw error;
      const rows = (data || []) as PinRow[];
      const nos = rows.map(r => r.r_no);
      if (!p.trim()) {
        if (rows.length === 1) window.prompt(`เพิ่ม ${cls} เลขที่ ${nos[0]} แล้ว — PIN เริ่มต้น (คัดลอกแจ้งนักเรียน)`, rows[0].r_pin);
        else await downloadPins(rows, `pin-เพิ่ม-${cls.replace('/', '-')}-${fileStamp()}.xlsx`);
      }
      notify(`เพิ่ม ${cls} เลขที่ ${nos[0]}${nos.length > 1 ? `–${nos[nos.length - 1]}` : ''} แล้ว${p.trim() ? ` (PIN เริ่มต้น ${p.trim()})` : ''}`);
      await loadRoster(cls); await loadTerms();
    });
  };

  /* ---------- สำรอง / ล้างข้อมูล ---------- */
  const exportBackup = () => run(async () => {
    const { data, error } = await supabase!.from('teacher_backup').select('*').limit(50000);
    if (error) throw error;
    const XLSX = await import('xlsx');
    const rows = (data || []).map((r: any) => ({
      'ปีการศึกษา': r.year_name, 'ภาคเรียน': r.term_name, 'ห้อง': r.class_name, 'เลขที่': r.student_no, 'รหัส': r.student_code, 'ชื่อ': r.display_name,
      'สถานะช่อง': r.is_active ? 'ใช้งาน' : 'ล็อก', 'ชุดที่': r.set_no ?? '', 'สถานะชุด': r.status ?? '', 'คะแนน': r.score ?? '', 'เริ่มเมื่อ': r.started_at ?? '', 'เสร็จเมื่อ': r.completed_at ?? ''
    }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'สำรองคะแนน');
    XLSX.writeFile(wb, `chinese-quest-backup-${fileStamp()}.xlsx`);
    notify(`ดาวน์โหลดไฟล์สำรองแล้ว (${rows.length} แถว)`);
  });
  const deleteTerm = (t: Term) => {
    const label = `${t.year_name} · ${t.name}`;
    const x = window.prompt(`⚠️ ลบภาคเรียน "${label}" (${t.slots} ช่อง)\nจะลบ: นักเรียน คะแนน และคำตอบของภาคเรียนนี้เท่านั้น\nภาคเรียนอื่นไม่ถูกแตะ กู้คืนไม่ได้ — ควรกดสำรองคะแนนก่อน${t.is_active ? '\n\nนี่คือภาคเรียนปัจจุบัน หลังลบระบบจะเปลี่ยนไปใช้ภาคเรียนล่าสุดที่เหลือ' : ''}\n\nพิมพ์คำว่า ลบภาคเรียน เพื่อยืนยัน`);
    if (x === null) return;
    if (x.trim() !== 'ลบภาคเรียน') { notify('พิมพ์ไม่ตรง ยกเลิกแล้ว'); return; }
    run(async () => { const { error } = await supabase!.rpc('admin_delete_term', { p_term_id: t.id, p_confirm: 'ลบภาคเรียน' }); if (error) throw error; notify(`ลบภาคเรียน ${label} แล้ว`); await reloadAll(); });
  };
  const clearAll = () => {
    const t = window.prompt(`ล้างคะแนนของนักเรียน "ทุกคน" ในภาคเรียนปัจจุบัน (${current ? `${current.year_name} · ${current.name}` : '-'})\nรายชื่อ ชื่อ และ PIN ยังอยู่ แต่คะแนนและคำตอบทุกชุดจะหาย กู้คืนไม่ได้\n\nพิมพ์คำว่า ล้างคะแนน เพื่อยืนยัน`);
    if (t === null) return;
    if (t.trim() !== 'ล้างคะแนน') { notify('พิมพ์ไม่ตรง ยกเลิกแล้ว'); return; }
    run(async () => { const { data, error } = await supabase!.rpc('admin_clear_all_scores'); if (error) throw error; notify(`ล้างคะแนนแล้ว (${data} ชุด)`); });
  };
  const wipeAll = () => {
    const t = window.prompt('⚠️ ลบข้อมูลทั้งหมดเพื่อเริ่มใหม่\nจะลบ: นักเรียนทุกคน คะแนน ภาคเรียน และปีการศึกษาทั้งหมด (ทุกปี)\nจะเก็บ: ห้อง ม.4–ม.6, คำศัพท์ และบัญชีครู\nกู้คืนไม่ได้ — ควรกดสำรองคะแนนก่อน\n\nพิมพ์คำว่า ลบทั้งหมด เพื่อยืนยัน');
    if (t === null) return;
    if (t.trim() !== 'ลบทั้งหมด') { notify('พิมพ์ไม่ตรง ยกเลิกแล้ว'); return; }
    run(async () => { const { error } = await supabase!.rpc('admin_wipe_all', { p_confirm: 'ลบทั้งหมด' }); if (error) throw error; notify('ลบข้อมูลทั้งหมดแล้ว ไปที่แท็บ "ภาคเรียน" เพื่อตั้งภาคเรียนเริ่มต้นใหม่'); await reloadAll(); setSlots([]); });
  };

  const stat = (s: Slot) => !s.is_active ? '🔒 ล็อก' : s.must_change_pin ? 'ยังไม่เคยตั้ง PIN' : '✅ ใช้งานแล้ว';
  const used = slots.filter(s => s.is_active && !s.must_change_pin).length;

  return <div className="admin">
    <div className="subtabs">
      <button className={tab === 'roster' ? 'on' : ''} onClick={() => setTab('roster')}>👥 นักเรียน / ล็อก</button>
      <button className={tab === 'term' ? 'on' : ''} onClick={() => setTab('term')}>📅 ภาคเรียน</button>
      <button className={tab === 'backup' ? 'on' : ''} onClick={() => setTab('backup')}>💾 สำรอง / ล้างข้อมูล</button>
    </div>
    <div className="term-badge">{current ? <>📅 ปีการศึกษา <b>{current.year_name}</b> · <b>{current.name}</b></> : <>⚠️ ยังไม่ได้ตั้งภาคเรียนปัจจุบัน — ไปที่แท็บ "ภาคเรียน"</>}</div>

    {tab === 'roster' && <>
      <div className="filters">
        <select value={cls} onChange={e => setCls(e.target.value)}>{classes.map(c => <option key={c}>{c}</option>)}</select>
        <button className="outline" disabled={busy} onClick={() => lockRangePrompt(false)}>🔒 ล็อกช่วงเลขที่</button>
        <button className="outline" disabled={busy} onClick={() => lockRangePrompt(true)}>🔓 ปลดล็อกช่วง</button>
        <button className="outline" disabled={busy || !cls} onClick={addStudents}>➕ เพิ่มนักเรียน</button>
      </div>
      <p className="hint-line">{cls}: {slots.length} ช่อง · ใช้งานแล้ว {used} · ล็อก {slots.filter(s => !s.is_active).length} — ห้องที่มีนักเรียนน้อยกว่า 40 คน ให้ล็อกเลขที่ที่เหลือ (เช่น มี 35 คน → ล็อกเลขที่ 36–40)</p>
      {slots.length === 0 && <p className="empty">ยังไม่มีช่องนักเรียนในห้องนี้ ไปที่แท็บ "ภาคเรียน" แล้วกด "สร้างช่องนักเรียน"</p>}
      <div className="table-wrap"><table><thead><tr><th>เลขที่</th><th>ชื่อ</th><th>สถานะ</th><th></th></tr></thead><tbody>
        {slots.map(s => <tr key={s.enrollment_id} className={s.is_active ? '' : 'not-started'}>
          <td>{s.student_no}</td><td>{s.display_name}</td><td>{stat(s)}</td>
          <td className="row-actions">
            <button className="outline sm" disabled={busy} onClick={() => setRange(s.student_no, s.student_no, !s.is_active)}>{s.is_active ? 'ล็อก' : 'ปลดล็อก'}</button>
            <button className="outline sm" disabled={busy} onClick={() => resetPin(s)}>รีเซ็ต PIN</button>
            <button className="outline sm" disabled={busy} onClick={() => clearScores(s)}>ล้างคะแนน</button>
          </td></tr>)}
      </tbody></table></div>
    </>}

    {tab === 'term' && <>
      <div className="term-now">
        <small>ภาคเรียนปัจจุบัน (นักเรียนจะเข้าเล่นในภาคเรียนนี้)</small>
        <b>{current ? `ปีการศึกษา ${current.year_name} · ${current.name}` : 'ยังไม่มี — เปิดภาคเรียนด้านล่าง'}</b>
        <span>ช่องนักเรียน {totals.all} · ใช้งาน {totals.active} · ล็อก {totals.all - totals.active}</span>
        <div className="term-pick">
          <label>เลือกภาคเรียนปัจจุบัน</label>
          <select value={current?.id ?? ''} disabled={busy || terms.length === 0} onChange={e => activate(Number(e.target.value))}>
            {!current && <option value="" disabled>— ยังไม่ได้เลือก —</option>}
            {terms.map(t => <option key={t.id} value={t.id}>{t.year_name} · {t.name} ({t.slots} ช่อง){t.is_active ? ' ★ ปัจจุบัน' : ''}</option>)}
          </select>
          {current && <button className="outline sm" disabled={busy} onClick={renameTerm}>✏️ แก้ชื่อปี/ภาคเรียนนี้</button>}
        </div>
      </div>

      <div className="term-actions">
        <div>
          <h4>เปิดภาคเรียนใหม่</h4>
          {current && suggestion.label && <p className="suggest">💡 แนะนำถัดไป: <b>{suggestion.label}</b> <button className="outline sm" onClick={() => { setFYear(suggestion.year); setFTerm(suggestion.term); setFMode(suggestion.mode); }}>ใช้ค่าที่แนะนำ</button></p>}
          <div className="form-row">
            <label>ปีการศึกษา <input value={fYear} onChange={e => setFYear(e.target.value)} placeholder="เช่น 2569" /></label>
            <label>ภาคเรียน <select value={fTerm} onChange={e => setFTerm(e.target.value)}>{TERM_NAMES.map(n => <option key={n}>{n}</option>)}</select></label>
          </div>
          {current ? <div className="radio-list">{(['copy', 'promote', 'empty'] as Mode[]).map(m => <label key={m}><input type="radio" name="mode" checked={fMode === m} onChange={() => setFMode(m)} /> {modeText[m]}</label>)}</div> : <p>ยังไม่มีภาคเรียนเดิม จะเริ่มแบบว่าง แล้วกดสร้างช่องนักเรียนด้านล่าง</p>}
          <button className="primary-sm" disabled={busy} onClick={openTerm}>เปิดภาคเรียนนี้</button>
        </div>

        <div>
          <h4>ช่องนักเรียนและ PIN เริ่มต้น</h4>
          <p>สร้างเลขที่ 1–40 ให้ครบทุกห้อง (ม.4–ม.6 ปีละ 4 ห้อง) ทุกคนต้องเปลี่ยน PIN และตั้งชื่อเองตอนเข้าครั้งแรก ห้องที่มีเกิน 40 คน ไปที่แท็บ "นักเรียน / ล็อก" แล้วกด "➕ เพิ่มนักเรียน"</p>
          <div className="radio-list">
            <label><input type="radio" name="pinmode" checked={pinMode === 'random'} onChange={() => setPinMode('random')} /> 🎲 สุ่ม PIN คนละ 6 หลัก (ดาวน์โหลดรายการเป็น Excel แจกรายคน)</label>
            <label><input type="radio" name="pinmode" checked={pinMode === 'same'} onChange={() => setPinMode('same')} /> PIN เดียวกันทุกคน</label>
          </div>
          {pinMode === 'same' && <div className="form-row"><label>PIN เริ่มต้น <input value={defaultPin} inputMode="numeric" maxLength={8} onChange={e => setDefaultPin(e.target.value)} placeholder="เช่น 123456" /></label></div>}
          <div className="btn-row">
            <button className="primary-sm" disabled={busy} onClick={generateAll}>สร้างช่องนักเรียนที่ยังขาด</button>
            {pinMode === 'same'
              ? <button className="outline" disabled={busy} onClick={applyDefaultPin}>ตั้ง PIN นี้ให้คนที่ยังไม่เคยตั้ง PIN เอง</button>
              : <button className="outline" disabled={busy} onClick={randomizePins}>🎲 สุ่ม PIN ใหม่ให้คนที่ยังไม่เคยตั้ง PIN เอง</button>}
          </div>
          {pinMode === 'same' && <p className="hint-line">⚠️ PIN เดียวกันทุกคน = เพื่อนเข้าช่องของคนอื่นแล้วเปลี่ยน PIN ก่อนเจ้าตัวได้ ถ้าเกิดขึ้น ใช้ "รีเซ็ต PIN" ที่แท็บนักเรียน และตรวจคอลัมน์ "ยังไม่เคยตั้ง PIN" หลังคาบแรก</p>}
        </div>
      </div>
    </>}

    {tab === 'backup' && <div className="term-actions">
      <div><h4>สำรองคะแนนทั้งหมด</h4><p>ดาวน์โหลดคะแนนทุกปีการศึกษา ทุกภาคเรียน ทุกห้อง เป็นไฟล์ Excel ไฟล์เดียว แนะนำทุกสัปดาห์ช่วงใช้งาน และก่อนเปลี่ยนภาคเรียน/ปี เก็บไว้ที่อื่นด้วย เช่น Google Drive</p><button className="primary-sm" disabled={busy} onClick={exportBackup}>⬇ สำรองคะแนนทั้งหมด (Excel)</button></div>
      <div className="danger"><h4>🗑️ ลบเฉพาะภาคเรียนใดภาคเรียนหนึ่ง</h4><p>ใช้เมื่อเปิดภาคเรียนผิด ลบเฉพาะภาคเรียนที่เลือก (นักเรียน คะแนน คำตอบ) ภาคเรียนอื่นไม่กระทบ กู้คืนไม่ได้ กดสำรองคะแนนก่อน</p>
        {terms.length === 0 && <p className="hint-line">ยังไม่มีภาคเรียน</p>}
        {terms.map(t => <div key={t.id} className="term-del"><span>{t.year_name} · {t.name} ({t.slots} ช่อง){t.is_active ? ' ★ ปัจจุบัน' : ''}</span><button className="outline sm" disabled={busy} onClick={() => deleteTerm(t)}>ลบ…</button></div>)}
      </div>
      <div className="danger"><h4>🧹 ล้างคะแนนทุกคน (ภาคเรียนปัจจุบัน)</h4><p>ใช้หลังทดลองระบบ เก็บรายชื่อ ชื่อ และ PIN ไว้ ล้างเฉพาะคะแนนและคำตอบ ล้างรายคนได้ที่แท็บ "นักเรียน / ล็อก"</p><button className="outline" disabled={busy} onClick={clearAll}>ล้างคะแนนทุกคน…</button></div>
      <div className="danger"><h4>🗑️ ลบข้อมูลทั้งหมดและเริ่มใหม่</h4><p>ลบนักเรียน คะแนน ภาคเรียน และปีการศึกษาทั้งหมด เก็บห้อง ม.4–ม.6 คำศัพท์ และบัญชีครูไว้ ใช้ตอนทดลองเสร็จและจะเริ่มใช้จริง กู้คืนไม่ได้ กดสำรองก่อน</p><button className="outline" disabled={busy} onClick={wipeAll}>ลบข้อมูลทั้งหมด…</button></div>
    </div>}
  </div>;
}
