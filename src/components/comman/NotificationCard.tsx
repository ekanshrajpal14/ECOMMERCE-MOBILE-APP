import { View, Text } from 'react-native';
import React from 'react';
import { Colors } from '../../theme/Color';
import { getRandomHexColor } from '../../utils/globalHelpers';

interface NotificationCardProps {
  unread?: boolean;
  title: string;
}

const NotificationCard = ({ unread = false, title }: NotificationCardProps) => {
  const takeFirstElem = title.charAt(1);
  console.log(takeFirstElem);
  const randomColor = getRandomHexColor();
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          padding: 12,
          position: 'relative',
        },
        unread && {
          borderRadius: 10,
          backgroundColor: '#edf5fd',
          paddingTop: 22,
        },
      ]}
    >
      <View
        style={{
          width: 50,
          height: 50,
          backgroundColor: randomColor + '21',
          borderRadius: 35,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            textTransform: 'uppercase',
            fontSize: 20,
            color: randomColor,
            fontWeight: 600,
          }}
        >
          {takeFirstElem}
        </Text>
      </View>
      <View style={{ width: '77%' }}>
        <Text>{title}</Text>
      </View>
      {unread && (
        <View
          style={{
            width: 7,
            height: 7,
            borderRadius: 5,
            backgroundColor: Colors.primary,
            position: 'absolute',
            top: '25%',
            right: '4%',
          }}
        ></View>
      )}
    </View>
  );
};

export default NotificationCard;
