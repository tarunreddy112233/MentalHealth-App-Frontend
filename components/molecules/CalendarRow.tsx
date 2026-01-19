import { View } from 'react-native';
import CalendarDay from '../atoms/CalendarDay';

export default function CalendarRow({ days }: { days: any[] }) {
  return (
    <View style={{ flexDirection: 'row', width: '100%' }}>
      {days.map((item, index) => (
        <CalendarDay
          key={index}
          day={item.day}
          isToday={item.isToday}
          isAppointment={item.isAppointment}
        />
      ))}
    </View>
  );
}
