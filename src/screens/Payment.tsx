import { View, Text } from 'react-native';
import React from 'react';
import Address from '../components/comman/Address';
import { BadgeDollarSign, CircleDollarSign, IdCard } from 'lucide-react-native';

const Payment = (props:any) => {

  return (
    <View style={{ padding: 20, gap: 20 }}>
      <Address
        title="Pay with Phonepe"
        icon={BadgeDollarSign}
        onSelect={() => props.navigation.replace('ThankYou')}
      />
      <Address
        title="Pay with Credit Card"
        icon={IdCard}
        onSelect={() => props.navigation.replace('ThankYou')}
      />
      <Address
        title="Pay with Google Pay"
        icon={CircleDollarSign}
        onSelect={() => props.navigation.replace('ThankYou')}
      />
    </View>
  );
};

export default Payment;
