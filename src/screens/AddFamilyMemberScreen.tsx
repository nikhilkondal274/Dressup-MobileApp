  import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import Slider from '@react-native-community/slider';

const AddFamilyMemberScreen = ({ navigation }: any) => {

  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState(165);

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ================= HEADER ================= */}

        <View style={styles.header}>

          <Text style={styles.heading}>
            Add Family Member
          </Text>
          
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>

        </View>


        {/* ================= NAME ================= */}

        <View style={styles.fieldContainer}>

          <Text style={styles.label}>
            NAME
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Jhon Smith"
            placeholderTextColor="#898989"
            style={styles.input}
          />

        </View>


        {/* ================= RELATION + GENDER ================= */}

        <View style={styles.row}>

          <View style={styles.halfField}>

            <Text style={styles.label}>
              RELATIONSHIP
            </Text>

            <TextInput
              value={relationship}
              onChangeText={setRelationship}
              placeholder="Select"
              placeholderTextColor="#898989"
              style={styles.input}
            />

          </View>
    

          <View style={styles.halfField}>

            <Text style={styles.label}>
              GENDER
            </Text>

            <TextInput
              value={gender}
              onChangeText={setGender}
              placeholder="Select"
              placeholderTextColor="#898989"
              style={styles.input}
            />

          </View>

        </View>


        {/* ================= HEIGHT ================= */}

        <View style={styles.heightSection}>

          <Text style={styles.heightText}>
            BASE HEIGHT : {height} CM
          </Text>

          <Slider
            style={styles.slider}
            minimumValue={100}
            maximumValue={220}
            step={1}
            value={height}
            onValueChange={setHeight}
            minimumTrackTintColor="#004D35"
            maximumTrackTintColor="#E9ECEB"
            thumbTintColor="#004D35"
          />

        </View>


        {/* ================= MEASUREMENT OPTIONS ================= */}

        <View style={styles.optionRow}>

          {/* Camera Scan */}

          <TouchableOpacity
            activeOpacity={0.75}
            style={styles.optionButton}
            onPress={() => {}}
          >

            <Text style={styles.cameraIcon}>
              📷
            </Text>

            <Text style={styles.optionText}>
              LAUNCH{'\n'}CAMERA SCAN
            </Text>

          </TouchableOpacity>


          {/* Manual Input */}

          <TouchableOpacity
            activeOpacity={0.75}
            style={styles.optionButton}
            onPress={() => {}}
          >

            <Text style={styles.measureIcon}>
              📏
            </Text>

            <Text style={styles.optionText}>
              MANUAL{'\n'}INPUT
            </Text>

          </TouchableOpacity>

        </View>


        {/* ================= ADD MEMBER ================= */}

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.addButton}
          onPress={() => {}}
        >
          <Text style={styles.addButtonText}>
            ADD MEMBER
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </View>
  );
};

export default AddFamilyMemberScreen;


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop:32,
  },

  scrollContent: {
    paddingHorizontal: 19,
    paddingTop: 24,
    paddingBottom: 40,
  },


  // ================= HEADER =================

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 25,
  },

  heading: {
    fontFamily: 'serif',
    fontSize: 27,
    fontWeight: '400',
    color: '#1B1B18',
  },

  closeButton: {
    width: 35,
    height: 35,

    justifyContent: 'center',
    alignItems: 'center',
  },

  closeText: {
    fontSize: 37,
    lineHeight: 38,
    fontWeight: '300',
    color: '#111111',
  },


  // ================= INPUT =================

  fieldContainer: {
    marginBottom: 24,
  },

  label: {
    fontSize: 11,
    fontWeight: '400',

    color: '#454545',

    marginBottom: 10,
  },

  input: {
    width: '100%',
    height: 48,

    borderWidth: 1,
    borderColor: '#E4E6E5',

    borderRadius: 4,

    paddingHorizontal: 15,

    fontSize: 13,
    color: '#242424',

    backgroundColor: '#FFFFFF',
  },


  // ================= ROW =================

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginBottom: 26,
  },

  halfField: {
    width: '48%',
  },


  // ================= HEIGHT =================

  heightSection: {
    marginBottom: 25,
  },

  heightText: {
    fontSize: 12,
    fontWeight: '400',

    color: '#777777',

    marginBottom: 8,
  },

  slider: {
    width: '100%',
    height: 30,

    marginLeft: -4,
  },


  // ================= OPTIONS =================

  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginBottom: 35,
  },

  optionButton: {
    width: '48%',
    height: 60,

    borderWidth: 1,
    borderColor: '#E7B96F',

    borderRadius: 11,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 12,

    backgroundColor: '#FFFFFF',
  },

  cameraIcon: {
    fontSize: 22,
    marginRight: 13,
  },

  measureIcon: {
    fontSize: 23,
    marginRight: 12,
  },

  optionText: {
    fontSize: 11,
    lineHeight: 15,

    fontWeight: '400',

    color: '#4D4D4D',
  },


  // ================= ADD BUTTON =================

  addButton: {
    width: '100%',
    height: 56,

    borderRadius: 7,

    backgroundColor: '#064A37',

    justifyContent: 'center',
    alignItems: 'center',
    top:200,
  },

  addButtonText: {
    color: '#FFFFFF',

    fontSize: 13,
    fontWeight: '500',

    letterSpacing: 0.4,
  },

});