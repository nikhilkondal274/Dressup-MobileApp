import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import AddIcon from '../assets/Icons/AddIcon.svg'





interface FamilyProfileHeaderProps {
  onAddPress?: () => void;
}

const FamilyProfileHeader: React.FC<FamilyProfileHeaderProps> = ({ onAddPress }) => {


  return (
    <View style={styles.container}>
      
      <Text style={styles.heading}>
        Family Profiles
      </Text>

      <TouchableOpacity
        style={styles.addButton}
        activeOpacity={0.8}
        onPress={onAddPress}
      >
        <View style={styles.iconCircle}>
          <AddIcon width={20} height={20}/>
        </View>

        <View>
          <Text style={styles.addText}>ADD</Text>
          <Text style={styles.subText}>Family Member</Text>
        </View>
      </TouchableOpacity>

    </View>


  );

};




export default FamilyProfileHeader;

const styles = StyleSheet.create({
  container: {
   
    paddingHorizontal: 20,
    marginTop:42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  heading: {
    fontSize: 24,
    fontFamily: 'serif',
    fontWeight: '400',
    color: '#181815',
  },

  addButton: {
    backgroundColor: '#00452F',
    borderRadius: 30,
    paddingVertical: 7,
    paddingLeft: 7,
    paddingRight: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.10)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  addText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: 'serif',
    fontWeight: '600',
    lineHeight: 16,
  },

  subText: {
    color: '#FFFFFF',
    fontSize: 8,
    opacity: 0.9,
    marginTop: 1,
  },
});