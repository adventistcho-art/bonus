// 임시 메모리 저장소 (데이터베이스 대신 사용)
interface InMemoryData {
  agendas: any[];
  settings: any;
  meetings: any[];
}

// global 객체에 저장하여 HMR(Hot Module Replacement) 시에도 데이터 유지
declare global {
  var memoryDB: InMemoryData | undefined;
  var nextAgendaId: number | undefined;
  var nextMeetingId: number | undefined;
}

// global 객체에 데이터가 없으면 초기화
if (!global.memoryDB) {
  global.memoryDB = {
    agendas: [],
    settings: {
      submissionStartDate: new Date().toISOString().split('T')[0],
      submissionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    meetings: [],
  };
}

if (!global.nextAgendaId) {
  global.nextAgendaId = 1;
}

if (!global.nextMeetingId) {
  global.nextMeetingId = 1;
}

const inMemoryDB = global.memoryDB;

export function getInMemoryDB() {
  return inMemoryDB;
}

export function addAgenda(agenda: any) {
  const newAgenda = {
    ...agenda,
    id: global.nextAgendaId!++,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  inMemoryDB.agendas.push(newAgenda);
  console.log('[DB] Added agenda:', newAgenda.id, 'Total agendas:', inMemoryDB.agendas.length);
  return newAgenda;
}

export function updateAgenda(id: number, updates: any) {
  const index = inMemoryDB.agendas.findIndex(a => a.id === id);
  if (index !== -1) {
    inMemoryDB.agendas[index] = {
      ...inMemoryDB.agendas[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    console.log('[DB] Updated agenda:', id);
    return inMemoryDB.agendas[index];
  }
  console.log('[DB] Agenda not found:', id);
  return null;
}

export function deleteAgenda(id: number) {
  const index = inMemoryDB.agendas.findIndex(a => a.id === id);
  if (index !== -1) {
    inMemoryDB.agendas.splice(index, 1);
    console.log('[DB] Deleted agenda:', id, 'Total agendas:', inMemoryDB.agendas.length);
    return true;
  }
  console.log('[DB] Agenda not found for deletion:', id);
  return false;
}

export function getAgendas(userId?: string) {
  console.log('[DB] Getting agendas. Total:', inMemoryDB.agendas.length, 'UserId filter:', userId);
  if (userId) {
    return inMemoryDB.agendas.filter(a => a.user_id === userId);
  }
  return inMemoryDB.agendas;
}

export function getAgendaById(id: number) {
  return inMemoryDB.agendas.find(a => a.id === id);
}

export function updateSettings(settings: any) {
  inMemoryDB.settings = { ...inMemoryDB.settings, ...settings };
  console.log('[DB] Updated settings:', inMemoryDB.settings);
  return inMemoryDB.settings;
}

export function addMeeting(meeting: any) {
  const newMeeting = {
    ...meeting,
    id: global.nextMeetingId!++,
    created_at: new Date().toISOString(),
  };
  inMemoryDB.meetings.push(newMeeting);
  console.log('[DB] Added meeting:', newMeeting.id);
  return newMeeting;
}

export function getMeetingById(id: number) {
  return inMemoryDB.meetings.find(m => m.id === id);
}
