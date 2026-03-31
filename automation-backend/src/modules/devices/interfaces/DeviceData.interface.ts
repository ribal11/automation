export interface DeviceData {
  id: string;
  name: string;
  status: 'On' | 'Off';
  device_type: string;
  room_id: string;
}
