import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import DownArrow from '../assets/Icons/DownArrow.svg'
import Card from '../assets/Icons/Card.svg'



// Import your SVGs
// import CardIcon from '../assets/Icons/CardIcon.svg';
// import Arrow from '../assets/Icons/Arrow.svg';

interface CardPaymentProps {
  amount?: string;
  defaultExpanded?: boolean;
  onPay?: (data?: any) => void;
}

const CardPayment: React.FC<CardPaymentProps> = ({
  amount = '₹1,85,000',
  defaultExpanded = true,
  onPay,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [cardError, setCardError] = useState(false);

  // CARD NUMBER FORMAT
  const handleCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);

    const formatted = cleaned
      .replace(/(.{4})/g, '$1 ')
      .trim();

    setCardNumber(formatted);

    if (cardError) {
      setCardError(false);
    }
  };

  // EXPIRY FORMAT MM / YY
  const handleExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);

    if (cleaned.length > 2) {
      setExpiry(
        `${cleaned.substring(0, 2)} / ${cleaned.substring(2)}`
      );
    } else {
      setExpiry(cleaned);
    }
  };

  const handlePay = () => {
    const number = cardNumber.replace(/\s/g, '');

    if (number.length !== 16) {
      setCardError(true);
      return;
    }

    setCardError(false);

    onPay?.({
      cardNumber: number,
      expiry,
      cvv,
    });
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <TouchableOpacity
        style={styles.header}
        activeOpacity={0.8}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <View style={styles.headerLeft}>

          {/* Replace with <CardIcon /> */}
          <Card style={{marginTop:-8}} width={22} height={22}/>
            <View>
                <Text style={styles.headerTitle}>Credit / Debit / ATM Card</Text>
                <Text style={styles.headerTitle2}>Add and secure cards as per RBI guidelines</Text>

                </View>
          

        </View>

        {/* Replace with your Arrow SVG */}
        <DownArrow style={[
                    styles.arrow,
                    {
                      transform: [
                        { rotate: isExpanded ? '180deg' : '0deg' },
                      ],
                    },
                  ] as any} />

      </TouchableOpacity>


      {/* COLLAPSIBLE BODY */}
      {isExpanded && (
        <View style={styles.content}>

          {/* CARD NUMBER */}
          <Text style={styles.label}>
            Card Number
          </Text>

          <View
            style={[
              styles.cardNumberBox,
              cardError && styles.inputError,
            ]}
          >
            <TextInput
              style={styles.cardNumberInput}
              placeholder="XXXX  XXXX  XXXX  XXXX"
              placeholderTextColor="#777"
              keyboardType="number-pad"
              value={cardNumber}
              onChangeText={handleCardNumber}
              maxLength={19}
            />

            {/* Small card indicator */}
            <View style={styles.smallCard}>
              <View style={styles.smallCardChip} />

              <View>
                <View style={styles.smallCardLine} />
                <View style={styles.smallCardLineShort} />
              </View>
            </View>

          </View>


          {/* ERROR */}
          {cardError && (
            <Text style={styles.errorText}>
              Card number is required
            </Text>
          )}


          {/* EXPIRY + CVV */}
          <View style={styles.detailsRow}>

            <View style={styles.field}>
              <Text style={styles.label}>
                Valid Thru
              </Text>

              <TextInput
                style={styles.input}
                placeholder="MM / YY"
                placeholderTextColor="#777"
                keyboardType="number-pad"
                value={expiry}
                onChangeText={handleExpiry}
                maxLength={7}
              />
            </View>


            <View style={styles.field}>
              <Text style={styles.label}>
                CVV
              </Text>

              <TextInput
                style={styles.input}
                placeholder="CVV"
                placeholderTextColor="#777"
                keyboardType="number-pad"
                secureTextEntry
                value={cvv}
                onChangeText={value =>
                  setCvv(
                    value
                      .replace(/\D/g, '')
                      .slice(0, 3)
                  )
                }
                maxLength={3}
              />
            </View>

          </View>


          {/* PAY BUTTON */}
          <TouchableOpacity
            style={styles.payButton}
            activeOpacity={0.85}
            onPress={handlePay}
          >
            <Text style={styles.payText}>
              Pay {amount}
            </Text>
          </TouchableOpacity>

        </View>
      )}

    </View>
  );
};

export default CardPayment;


const styles = StyleSheet.create({

  container: {
    marginHorizontal: 24,
    marginVertical: 4,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    overflow: 'hidden',
  },


  /* ---------------- HEADER ---------------- */

  header: {
    height: 60,

    paddingHorizontal: 16,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft:4,
  },

  headerTitle: {
    marginLeft: 12,
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
    marginBottom:2,
  },
  headerTitle2: {
    marginLeft: 12,
    fontSize: 11,
    fontWeight: '600',
    color: '#6E6961',
  },


  /* CARD ICON */

  cardIcon: {
    width: 30,
    height: 22,

    borderWidth: 2,
    borderColor: '#111',
    borderRadius: 3,

    justifyContent: 'center',
  },

  cardIconLine: {
    width: '100%',
    height: 2,
    backgroundColor: '#111',
  },

  cardIconDot: {
    position: 'absolute',

    right: 4,
    top: 4,

    width: 5,
    height: 4,

    borderRadius: 1,
    backgroundColor: '#111',
  },


  /* ARROW */

  arrow: {
    fontSize: 32,
    lineHeight: 32,
    color: '#111',
  },


  /* ---------------- BODY ---------------- */

  content: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
  },


  /* LABEL */

  label: {
    fontSize: 15,
    fontWeight: '400',
    color: '#222',

    marginBottom: 4,
  },


  /* CARD NUMBER */

  cardNumberBox: {
    height: 46,

    flexDirection: 'row',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#E3E5E7',
    borderRadius: 8,

    paddingHorizontal: 12,

    backgroundColor: '#FFFFFF',
  },

  cardNumberInput: {
    flex: 1,

    fontSize: 14,
    color: '#222',

    paddingVertical: 0,
  },

  inputError: {
    borderColor: '#FF3B30',
  },


  /* ERROR */

  errorText: {
    marginTop: 10,
    marginBottom: 26,

    fontSize: 13,
    color: '#FF3333',
  },


  /* SMALL CARD */

  smallCard: {
    width: 30,
    height: 23,

    borderRadius: 3,

    backgroundColor: '#D8F5FF',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 4,
  },

  smallCardChip: {
    width: 4,
    height: 4,

    marginRight: 4,

    backgroundColor: '#FFE18C',
  },

  smallCardLine: {
    width: 8,
    height: 3,

    marginBottom: 2,

    backgroundColor: '#E5B8F1',
  },

  smallCardLineShort: {
    width: 5,
    height: 2,

    backgroundColor: '#E5B8F1',
  },


  /* ---------------- EXPIRY / CVV ---------------- */

  detailsRow: {
    flexDirection: 'row',
    gap: 26,
    marginTop: 16,
  },

  field: {
    flex: 1,
  },

  input: {
    height: 36,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#E3E5E7',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    color: '#222',
  },


  /* ---------------- PAY ---------------- */

  payButton: {
    height: 34,

    marginTop: 20,

    borderRadius: 8,

    backgroundColor: '#064839',

    justifyContent: 'center',
    alignItems: 'center',
  },

  payText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },

});