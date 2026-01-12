import { View, Text, ScrollView, StyleSheet } from 'react-native';
import React from 'react';
import CartBox from '../components/comman/CartBox';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/slices/store';
import { Colors } from '../theme/Color';
import Button from '../components/comman/Button';

const Cart = (props:any) => {
  const { cart } = useSelector((state: RootState) => state.product);
  return (
    <ScrollView style={{ backgroundColor: '#fff' }}>
      <View style={{ padding: 30, width: '100%', gap: 30 }}>
        {cart && cart.length > 0 ? (
          cart.map(item => (
            <CartBox
              key={item.id}
              id={item.id}
              title={item?.title || 'Title'}
              price={item?.price || 100}
              quantity={item?.qty || 1}
              image={item?.image || ''}
            />
          ))
        ) : (
          <Text>No items added</Text>
        )}
      </View>
      {cart && cart.length > 0 && (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: 30,
          }}
        >
          <View
            style={{
              backgroundColor: '#edf5fd86',
              padding: 20,
              borderRadius: 15,
              borderWidth: 1,
              borderStyle: 'dashed',
              borderColor: Colors.primary,
            }}
          >
            <Text
              style={{
                textAlign: 'center',
                fontSize: 17,
                marginBottom: 10,
                marginTop: -5,
                fontWeight: 700,
              }}
            >
              Order Details
            </Text>
            <View
              style={{
                alignItems: 'center',
                width: '100%',
                gap: 10,
              }}
            >
              <View style={[styles.items]}>
                <Text>Total items</Text>
                <Text>0</Text>
              </View>
              <View style={[styles.items]}>
                <Text>Shipping Charges</Text>
                <Text>0</Text>
              </View>
              <View style={[styles.items]}>
                <Text>Total Tax</Text>
                <Text>0</Text>
              </View>
              <View style={[styles.items]}>
                <Text style={[styles.grandTotal]}>Grand Total</Text>
                <Text style={[styles.grandTotal]}>$0</Text>
              </View>
            </View>
          </View>
          <Button
            customCss={{ backgroundColor: Colors.primary, marginTop: 10 }}
            customTextCss={{
              color: '#fff',
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: 1,
            }}
            label="Proceed to Payment"
            handleButtonClick={() => props.navigation.navigate('Shipping')}
          />
        </View>
      )}
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  items: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    width: '100%',
  },
  grandTotal: {
    fontSize: 17,
    fontWeight: 700,
    color: Colors.primary,
  },
});

export default Cart;
