import { View, Text } from 'react-native';
import React, { useState } from 'react';
import Address from '../components/comman/Address';
import { BriefcaseBusiness, Home, MapPin } from 'lucide-react-native';
import Button from '../components/comman/Button';
import { Colors } from '../theme/Color';

const ShippingAddress = (props: any) => {
  const [address, setAddress] = useState([
    {
      title: 'Home Address :',
      location: 'A1 Sector c Indrapuri bhopal MP ',
      icon: Home,
    },
    {
      title: 'Office Address :',
      location: 'Hacker Kernel IT Park bhopal MP ',
      icon: BriefcaseBusiness,
    },
  ]);
  console.log(props);
  
  const [isActive, setIsActive] = useState(0);
  return (
    <View style={{ padding: 25, gap: 15 }}>
      {address.length > 0 &&
        address.map((item, idx) => (
          <Address
            icon={item.icon}
            title={item.title}
            para={item.location}
            onSelect={() => setIsActive(idx)}
            key={idx}
            index={isActive === idx ? true : false}
          />
        ))}
      <Button
        customCss={{ backgroundColor: Colors.primary }}
        customTextCss={{ color: '#fff', fontWeight: 700, letterSpacing: 1 }}
        label="Continue"
        handleButtonClick={() => props.navigation.navigate("Payment")}
      />
      <Button
        customCss={{ borderWidth: 1, borderColor: Colors.primary }}
        customTextCss={{
          color: Colors.primary,
          fontWeight: 700,
          letterSpacing: 1,
        }}
        label="Add New Address"
      />
    </View>
  );
};

export default ShippingAddress;
