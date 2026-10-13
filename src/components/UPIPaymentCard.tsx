import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import UPI from '../assets/Icons/UPI.svg'
import DownArrow from '../assets/Icons/DownArrow.svg'

interface UPIPaymentCardProps {
  amount?: string;
  defaultExpanded?: boolean;
  onVerify?: (upiId: string) => void;
  onPay?: (upiId?: string) => void;
  onHowToFind?: () => void;
}

const UPIPaymentCard: React.FC<UPIPaymentCardProps> = ({
  amount = '₹1,85,000',
  defaultExpanded = true,
  onVerify,
  onPay,
  onHowToFind,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [selectedOption, setSelectedOption] = useState('upi');
  const [upiId, setUpiId] = useState('');

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <TouchableOpacity
        style={styles.header}
        activeOpacity={0.8}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <View style={styles.headerLeft}>
          <UPI style={{marginTop:-2}} width={29} height={29}/>
            <View>
          <Text style={styles.headerTitle}>UPI</Text>
          <Text style={styles.headerTitle2}>Pay by any UPI app</Text>

          </View>
          
        </View>
        

        
          <DownArrow style={[
            styles.arrow,
            {
              transform: [
                { rotate: isExpanded ? '180deg' : '0deg' },
              ],
            },
          ] as any} />
        
      </TouchableOpacity>


      {/* COLLAPSIBLE CONTENT */}
      {isExpanded && (
        <View style={styles.content}>

          {/* SCAN QR */}
          <TouchableOpacity
            style={styles.optionRow}
            activeOpacity={0.8}
            onPress={() => setSelectedOption('qr')}
          >
            <RadioButton
              selected={selectedOption === 'qr'}
            />

            <Text style={styles.optionText}>
              Scan QR and Pay
            </Text>
          </TouchableOpacity>


          <View style={styles.divider} />


          {/* ADD UPI ID */}
          <TouchableOpacity
            style={styles.upiOptionRow}
            activeOpacity={0.8}
            onPress={() => setSelectedOption('upi')}
          >
            <View style={styles.optionLeft}>
              <RadioButton
                selected={selectedOption === 'upi'}
              />

              <Text style={styles.optionText}>
                Add new UPI ID
              </Text>
            </View>

            <TouchableOpacity
              onPress={onHowToFind}
              activeOpacity={0.7}
            >
              <Text style={styles.howTo}>
                How to{'\n'}find?
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>


          {/* UPI FORM */}
          {selectedOption === 'upi' && (
            <View style={styles.form}>

              <Text style={styles.label}>
                UPI ID
              </Text>

              <View style={styles.inputRow}>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your UPI ID"
                  placeholderTextColor="#777"
                  value={upiId}
                  onChangeText={setUpiId}
                  autoCapitalize="none"
                />

                <TouchableOpacity
                  style={styles.verifyButton}
                  activeOpacity={0.8}
                  onPress={() => onVerify?.(upiId)}
                >
                  <Text style={styles.verifyText}>
                    Verify
                  </Text>
                </TouchableOpacity>

              </View>


              {/* PAY BUTTON */}
              <TouchableOpacity
                style={styles.payButton}
                activeOpacity={0.85}
                onPress={() => onPay?.(upiId)}
              >
                <Text style={styles.payText}>
                  Pay {amount}
                </Text>
              </TouchableOpacity>

            </View>
          )}

        </View>
      )}

    </View>
  );
};


/* ---------------- RADIO BUTTON ---------------- */

const RadioButton = ({ selected }: { selected?: boolean }) => {
  return (
    <View
      style={[
        styles.radioOuter,
        selected && styles.radioOuterSelected,
      ]}
    >
      {selected && (
        <View style={styles.radioInner} />
      )}
    </View>
  );
};


export default UPIPaymentCard;


const styles = StyleSheet.create({

  container: {
    marginHorizontal: 24,
    marginVertical: 5,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E7E7E7',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop:24,
  },


  /* HEADER */

  header: {
    height: 60,
    paddingHorizontal: 16,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    gap:10
   
  },


  upiIconText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#111',
  },

  headerTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  headerTitle2: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6961',
  },

  arrow: {
    fontSize: 34,
    lineHeight: 34,
    color: '#111',
    fontWeight: '400',
  },


  /* CONTENT */

  content: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingBottom: 14,
  },


  /* OPTIONS */

  optionRow: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
  },

  upiOptionRow: {
    marginTop:14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionText: {
    marginLeft: 12,

    fontSize: 14,
    fontWeight: '400',
    color: '#74706D',
  },


  /* RADIO */

  radioOuter: {
    width: 20,
    height: 20,

    borderRadius: 17,

    borderWidth: 2,
    borderColor: '#DADADA',

    justifyContent: 'center',
    alignItems: 'center',
  },

  radioOuterSelected: {
    borderColor: '#0757FF',
  },

  radioInner: {
    width: 12,
    height: 12,

    borderRadius: 11,

    backgroundColor: '#0757FF',
  },


  /* DIVIDER */

  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
  },


  /* HOW TO FIND */

  howTo: {
    fontSize: 12,
    color: '#0047E8',
    textAlign: 'left',
    marginRight: 14,
  },


  /* FORM */

  form: {
    paddingLeft: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#292929',
    marginBottom: 10,
    marginTop:10,
  },


  /* INPUT */

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:8,
    
  },

  input: {
    flex: 1,
    height: 36,
    paddingHorizontal: 8,

    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,

    backgroundColor: '#FFFFFF',

    fontSize: 14,
    color: '#222',
  },


  /* VERIFY */

  verifyButton: {
    width: 76,
    height: 36,

    borderRadius: 8,

    backgroundColor: '#073FD5',

    justifyContent: 'center',
    alignItems: 'center',
  },

  verifyText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },


  /* PAY */

  payButton: {
    height: 42,
    marginTop: 14,
    backgroundColor: '#064839',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  payText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
  },

}); 