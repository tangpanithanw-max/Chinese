import React, { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';

type Slot = { enrollment_id: string; class_name: string; student_no: number; student_code: string; display_name: string; is_active: boolean; must_change_pin: boolean };
type Term = { id: number; name: string; is_active: boolean; academic_years: { name: string } | null };
type PinRow = { r_class: string; r_no: number; r_code: string; r_pin: string };

const classOrder = (a: string, b: string) => a.localeCompare(b, 'th', { numeric: true });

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

  const loadClasses = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.from('classes').select('class_name');
    const list = (data || []).map((r: any) => r.class_name as string).sort(classOrder);
    setClasses(list);
    setCls(c => c || list[0] || '');
  }, []);
  const loadRoster = useCallback(async (c: string) => {
    if (!supabase || !c) return;
    const { data, error } = await supabase.from('teacher_roster').select('*').eq('class_name', c).order('student_no');
    if (error) notify(error.message); else setSlots((data || []) as Slot[]);
  }, [notify]);
  const loadTerms = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.from('academic_terms').select('id,name,is_active,academic_years(name)').order('id', { ascending: false });
    setTerms((data || []) as any);
    const { data: all } = await supabase.from('teacher_roster').select('is_active');
    setTotals({ all: (all || []).length, active: (all || []).filter((r: any) => r.is_active).length });
  }, []);

  useEffect(() => { loadClasses(); loadTerms(); }, [loadClasses, loadTerms]);
  useEffect(() => { loadRoster(cls); }, [cls, loadRoster]);

  const current = terms.find(t => t.is_active);
  const yearName = current?.academic_years?.name || '';

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try { await fn(); } catch (e: any) { notify(e.message || 'เกิดข้อผิดพลาด'); } finally { setBusy(false); }
  };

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
    if (!window.confirm(`รีเซ็ต PIN ของ ${cls} เลขที่ ${s.student_no} (${s.display_name})?\nระบบจะสร้าง PIN ใหม่ให้ และบังคับให้นักเรียนเปลี่ยนตอนเข้าครั้งหน้า`)) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_reset_pin', { p_enrollment_id: s.enrollment_id });
      if (error) throw error;
      window.prompt(`PIN ใหม่ของ ${cls} เลขที่ ${s.student_no} (คัดลอกแล้วแจ้งนักเรียน — ระบบไม่เก็บ PIN ไว้ดูย้อนหลัง)`, data as string);
      await loadRoster(cls);
    });
  };
  const generateAll = () => {
    if (!window.confirm('สร้างช่องนักเรียนที่ยังขาดในทุกห้อง (ห้องละ 40 คน) ของภาคเรียนปัจจุบัน?\nระบบจะดาวน์โหลดไฟล์ Excel รายการ PIN เริ่มต้น เก็บไฟล์นี้ไว้ให้ดี')) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_generate_all', { p_count: 40 });
      if (error) throw error;
      const rows = (data || []) as PinRow[];
      if (rows.length) { await downloadPins(rows, `pin-start-${yearName}.xlsx`); notify(`สร้างช่องใหม่ ${rows.length} ช่อง และดาวน์โหลดรายการ PIN แล้ว`); }
      else notify('ทุกห้องมีช่องครบแล้ว ไม่มีช่องใหม่ให้สร้าง');
      await loadRoster(cls); await loadTerms();
    });
  };
  const openNextTerm = () => {
    const name = window.prompt(`เปิดภาคเรียนถัดไปของปีการศึกษา ${yearName}\nชื่อภาคเรียนใหม่:`, 'ภาคเรียนที่ 2'); if (!name) return;
    if (!window.confirm(`ยืนยันเปิด "${yearName} · ${name}" ?\n• นักเรียนทุกคนอยู่ห้อง/เลขที่เดิม และใช้ PIN เดิม\n• คะแนนเริ่มนับใหม่ (คะแนนภาคเรียนเก่ายังเก็บไว้)\n• ทุกคนต้องเข้าสู่ระบบใหม่`)) return;
    run(async () => {
      const { error } = await supabase!.rpc('admin_open_term', { p_year_name: yearName, p_term_name: name, p_promote: false });
      if (error) throw error;
      notify(`เปิด ${yearName} · ${name} แล้ว`); await loadTerms(); await loadRoster(cls);
    });
  };
  const openNewYear = () => {
    const guess = /^\d+$/.test(yearName) ? String(Number(yearName) + 1) : '';
    const y = window.prompt('ปีการศึกษาใหม่ (เช่น 2570):', guess); if (!y) return;
    const name = window.prompt('ชื่อภาคเรียนแรกของปีใหม่:', 'ภาคเรียนที่ 1'); if (!name) return;
    if (!window.confirm(`ยืนยันเปิดปีการศึกษา ${y} · ${name} และเลื่อนชั้น?\n• ม.4 → ม.5, ม.5 → ม.6 (ห้องเดิม เลขที่เดิม)\n• ม.6 จบการศึกษา (ข้อมูลเก่ายังเก็บไว้)\n• สร้างช่อง ม.4 ใหม่ 4 ห้อง × 40 คน พร้อม PIN เริ่มต้น (ดาวน์โหลดเป็น Excel)\n• ทุกคนต้องเข้าสู่ระบบใหม่\n\nแนะนำ: กด "สำรองคะแนนทั้งหมด" ก่อน`)) return;
    run(async () => {
      const { data, error } = await supabase!.rpc('admin_open_term', { p_year_name: y, p_term_name: name, p_promote: true });
      if (error) throw error;
      const rows = (data || []) as PinRow[];
      if (rows.length) await downloadPins(rows, `pin-ม4-ใหม่-${y}.xlsx`);
      notify(`เปิดปีการศึกษา ${y} แล้ว${rows.length ? ` และดาวน์โหลด PIN ม.4 ใหม่ ${rows.length} คน` : ''}`);
      await loadTerms(); await loadClasses(); await loadRoster(cls);
    });
  };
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
    const d = new Date(); const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    XLSX.writeFile(wb, `chinese-quest-backup-${stamp}.xlsx`);
    notify(`ดาวน์โหลดไฟล์สำรองแล้ว (${rows.length} แถว)`);
  });

  const stat = (s: Slot) => !s.is_active ? '🔒 ล็อก' : s.must_change_pin ? 'ยังไม่เคยตั้ง PIN' : '✅ ใช้งานแล้ว';
  const used = slots.filter(s => s.is_active && !s.must_change_pin).length;

  return <div className="admin">
    <div className="subtabs">
      <button className={tab === 'roster' ? 'on' : ''} onClick={() => setTab('roster')}>👥 นักเรียน / ล็อก</button>
      <button className={tab === 'term' ? 'on' : ''} onClick={() => setTab('term')}>📅 ภาคเรียน</button>
      <button className={tab === 'backup' ? 'on' : ''} onClick={() => setTab('backup')}>💾 สำรองข้อมูล</button>
    </div>

    {tab === 'roster' && <>
      <div className="filters">
        <select value={cls} onChange={e => setCls(e.target.value)}>{classes.map(c => <option key={c}>{c}</option>)}</select>
        <button className="outline" disabled={busy} onClick={() => lockRangePrompt(false)}>🔒 ล็อกช่วงเลขที่</button>
        <button className="outline" disabled={busy} onClick={() => lockRangePrompt(true)}>🔓 ปลดล็อกช่วง</button>
      </div>
      <p className="hint-line">{cls}: {slots.length} ช่อง · ใช้งานแล้ว {used} · ล็อก {slots.filter(s => !s.is_active).length} — ห้องที่มีนักเรียนน้อยกว่า 40 คน ให้ล็อกเลขที่ที่เหลือ (เช่น มี 35 คน → ล็อกเลขที่ 36–40)</p>
      {slots.length === 0 && <p className="empty">ยังไม่มีช่องนักเรียนในห้องนี้ ไปที่แท็บ "ภาคเรียน" แล้วกด "สร้างช่องนักเรียน"</p>}
      <div className="table-wrap"><table><thead><tr><th>เลขที่</th><th>ชื่อ</th><th>สถานะ</th><th></th></tr></thead><tbody>
        {slots.map(s => <tr key={s.enrollment_id} className={s.is_active ? '' : 'not-started'}>
          <td>{s.student_no}</td><td>{s.display_name}</td><td>{stat(s)}</td>
          <td className="row-actions">
            <button className="outline sm" disabled={busy} onClick={() => setRange(s.student_no, s.student_no, !s.is_active)}>{s.is_active ? 'ล็อก' : 'ปลดล็อก'}</button>
            <button className="outline sm" disabled={busy} onClick={() => resetPin(s)}>รีเซ็ต PIN</button>
          </td></tr>)}
      </tbody></table></div>
    </>}

    {tab === 'term' && <>
      <div className="term-now"><small>ภาคเรียนที่เปิดใช้งานตอนนี้</small><b>{current ? `ปีการศึกษา ${yearName} · ${current.name}` : 'ยังไม่มี'}</b><span>ช่องนักเรียน {totals.all} · ใช้งาน {totals.active} · ล็อก {totals.all - totals.active}</span></div>
      <div className="term-actions">
        <div><h4>1) สร้างช่องนักเรียน (ครั้งแรก)</h4><p>สร้างเลขที่ 1–40 ให้ครบทุกห้อง (ม.4–ม.6 ปีละ 4 ห้อง) พร้อม PIN เริ่มต้นสุ่มคนละ 6 หลัก ดาวน์โหลดเป็น Excel แยกชีตตามห้อง นักเรียนจะตั้งชื่อและเปลี่ยน PIN เองตอนเข้าครั้งแรก</p><button className="primary-sm" disabled={busy} onClick={generateAll}>สร้างช่องนักเรียนที่ยังขาด</button></div>
        <div><h4>2) เปิดภาคเรียนถัดไป (ปีเดิม)</h4><p>เช่น ภาคเรียนที่ 1 → 2 นักเรียนอยู่ห้องเดิม เลขที่เดิม PIN เดิม คะแนนเริ่มใหม่ ข้อมูลภาคเรียนเก่าเก็บไว้ครบ</p><button className="primary-sm" disabled={busy || !current} onClick={openNextTerm}>เปิดภาคเรียนถัดไป</button></div>
        <div><h4>3) เปิดปีการศึกษาใหม่ + เลื่อนชั้น</h4><p>ม.4→ม.5, ม.5→ม.6, ม.6 จบ และสร้างช่อง ม.4 ใหม่พร้อม PIN ทำปีละครั้งตอนเปิดเทอม 1</p><button className="primary-sm" disabled={busy || !current} onClick={openNewYear}>เปิดปีการศึกษาใหม่</button></div>
      </div>
      <p className="hint-line">ก่อนกดข้อ 2 หรือ 3 ควรกด "สำรองข้อมูล" ก่อนทุกครั้ง</p>
    </>}

    {tab === 'backup' && <div className="term-actions">
      <div><h4>สำรองคะแนนทั้งหมด</h4><p>ดาวน์โหลดคะแนนทุกปีการศึกษา ทุกภาคเรียน ทุกห้อง เป็นไฟล์ Excel ไฟล์เดียว แนะนำให้ทำทุกสัปดาห์ช่วงที่ใช้งาน และก่อนเปลี่ยนภาคเรียน/ปีการศึกษา เก็บไว้ในที่อื่นด้วย เช่น Google Drive</p><button className="primary-sm" disabled={busy} onClick={exportBackup}>⬇ สำรองคะแนนทั้งหมด (Excel)</button></div>
      <div><h4>เช็กว่าโปรเจกต์ Supabase ไม่ถูกหยุด</h4><p>Supabase แพ็กเกจฟรีจะหยุดโปรเจกต์ถ้าแทบไม่มีการใช้งานต่อเนื่อง 7 วัน ถ้าโปรเจกต์ถูกหยุด นักเรียนจะเข้าเกมไม่ได้ ดูวิธีป้องกันและวิธีกู้คืนได้ในคำแนะนำที่ผมให้ในแชต</p></div>
    </div>}
  </div>;
}
