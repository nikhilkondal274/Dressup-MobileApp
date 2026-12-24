import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Calender from '../assets/Icons/Calender.svg'
import Arrow11 from '../assets/Icons/Arrow11.svg'
import Leaft from '../assets/Icons/Leaft.svg'







const FamilyProfiles = () => {


  const familyMembers = [
    {
      id: '1',
      name: 'Priya',
      relation: 'ME',
      initial: 'P',
      color: '#004D35',
      tagBg: '#E1E5E2',
      accentBg: '#DCE8E2',
    },
    {
      id: '2',
      name: 'Ananya',
      relation: 'SPOUSE',
      initial: 'A',
      color: '#B6782B',
      tagBg: '#F7E5D3',
      accentBg: '#FBE9D9',
    },
    {
      id: '3',
      name: 'Rajesh',
      relation: 'FATHER',
      initial: 'R',
      color: '#292929',
      tagBg: '#E4E2E0',
      accentBg: '#EEE9E8',
    },
    {
      id: '4',
      name: 'Priya',
      relation: 'KID',
      initial: 'P',
      color: '#A5112E',
      tagBg: '#F7C5CC',
      accentBg: '#FBE0E3',
    },
  ];

  return (
    <View style={styles.container}>

      {familyMembers.map(item => (
        <View
          key={item.id}
          style={styles.card}
        >

          {/* Background Corner Decoration */}
          <View
            style={[
              styles.cornerShape,
              { backgroundColor: item.accentBg },
            ]} />

            <View style={styles.leafContainer}> <Leaft width={58} height={95} /> </View>

          {/* ================= TOP ================= */}

          <View style={styles.profileRow}>

            {/* Avatar */}
            <View style={styles.avatarBorder}>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: item.color },
                ]}
              >
                <Text style={styles.avatarText}>
                  {item.initial}
                </Text>
              </View>
            </View>

            {/* Name + Relation */}
            <View style={styles.nameContainer}>

              <Text style={styles.name}>
                {item.name}
              </Text>

              <View
                style={[
                  styles.relationBadge,
                  { backgroundColor: item.tagBg },
                ]}
              > 
                <Text style={styles.relationText}>
                  {item.relation}
                </Text>
                
              </View>

            </View>

          </View>


          {/* ================= SIZE ================= */}

          <View style={styles.detailRow}>

            <Text style={styles.rulerIcon}>
              📏
            </Text>

            <View>

              <Text style={styles.detailValue}>
                36cm - 29cm
              </Text>

              <Text style={styles.detailLabel}>
                SIZE
              </Text>

            </View>

          </View>


          {/* Divider */}

          <View style={styles.divider} />


          {/* ================= LAST SCANNED ================= */}

          <View style={styles.bottomRow}>

            <View style={styles.scanRow}>

              <Calender height={28} width={28}/>

              <View>

                <Text style={styles.detailValue}>
                  Scanned Sep 2026
                </Text>

                <Text style={styles.detailLabel}>
                  LAST SCANNED
                </Text>

              </View>

            </View>


            {/* Arrow Button */}

            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                styles.arrowButton,
                { backgroundColor: item.accentBg },
              ]}
            >

              <Arrow11 height={16} width={16}/>

            </TouchableOpacity>

          </View>

        </View>
      ))}

    </View>
  );
};

export default FamilyProfiles;


const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',

    paddingHorizontal: 20,
    paddingVertical: 20,

   

    rowGap: 16,
  },

  leafContainer: {
  position: 'absolute',
  top: 0,
  right: 0,
  zIndex: 1,
},


  // ================= CARD =================

  card: {
    width: '100%',

    backgroundColor: '#FFFFFF',

    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0DC',

    paddingHorizontal: 17,
    paddingVertical: 16,

    overflow: 'hidden',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,

    elevation: 2,
  },


  // ================= CORNER =================

  cornerShape: {
    position: 'absolute',

    width: 82,
    height: 105,

    right: -15,
    top: -10,

    borderBottomLeftRadius: 65,

    opacity: 0.65,
  },


  // ================= PROFILE =================

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',

    zIndex: 2,
  },

  avatarBorder: {
    width: 50,
    height: 50,

    borderRadius: 35,

    borderWidth: 2,
    borderColor: '#8D8D87',

    padding: 3,

    backgroundColor: '#FFFFFF',
  },

  avatar: {
    flex: 1,

    borderRadius: 35,

    justifyContent: 'center',
    alignItems: 'center',
  },


  avatarText: {
    color: '#FFFFFF',

    fontSize: 20,
    fontWeight: '400',
  },


  // ================= NAME =================

  nameContainer: {
    marginLeft: 13,

    alignItems: 'flex-start',
  },

  name: {
    fontFamily: 'serif',

    fontSize: 25,
    fontWeight: '500',

    color: '#181815',

    marginBottom: 5,
  },


  // ================= RELATION =================

  relationBadge: {
    borderRadius: 20,

    paddingHorizontal: 11,
    paddingVertical: 4,
  },

  relationText: {
    fontSize: 9,

    color: '#55483D',

    fontWeight: '500',
  },


  // ================= SIZE =================

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 14,
  },

  rulerIcon: {
    fontSize: 22,

    marginRight: 11,
  },

  detailValue: {
    fontSize: 12,

    color: '#464646',

    fontWeight: '600',
  },

  detailLabel: {
    fontSize: 8,

    color: '#99958E',

    letterSpacing: 1.3,

    marginTop: 3,
  },


  // ================= DIVIDER =================

  divider: {
    height: 1,

    backgroundColor: '#E3E2DE',

    marginTop: 10,
  },


  // ================= BOTTOM =================

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    marginTop: 8,
  },

  scanRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:8,
  },

  calendarIcon: {
    fontSize: 25,

    color: '#82663F',

    marginRight: 10,
  },


  // ================= ARROW =================

  arrowButton: {
    width: 45,
    height: 45,

    borderRadius: 23,

    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    fontSize: 28,

    fontWeight: '300',
  },

});


// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
// } from 'react-native';

// import Calender from '../assets/Icons/Calender.svg';
// import Arrow11 from '../assets/Icons/Arrow11.svg';
// import Leaft from '../assets/Icons/Leaft.svg';

// const FamilyProfileCard = ({
//   name,
//   relation,
//   initial,
//   size = '36cm - 29cm',
//   lastScanned = 'Scanned Sep 2026',

//   profileColor = '#004D35',
//   badgeColor = '#DDE4E1',
//   accentColor = '#DCE8E2',

//   onPress,
// }) => {
//   return (
//     <View style={styles.card}>

//       {/* =========================
//           TOP RIGHT DECORATION
//       ========================== */}

//       <View
//         style={[
//           styles.cornerDecoration,
//           { backgroundColor: accentColor },
//         ]}
//       />

//       <View style={styles.leafContainer}>
//         <Leaft
//           width={46}
//           height={83}
//         />
//       </View>


//       {/* =========================
//           PROFILE
//       ========================== */}

//       <View style={styles.profileRow}>

//         <View style={styles.avatarOuter}>

//           <View
//             style={[
//               styles.avatar,
//               { backgroundColor: profileColor },
//             ]}
//           >
//             <Text style={styles.avatarText}>
//               {initial}
//             </Text>
//           </View>

//         </View>


//         <View style={styles.profileInfo}>

//           <Text
//             style={styles.name}
//             numberOfLines={1}
//           >
//             {name}
//           </Text>

//           <View
//             style={[
//               styles.badge,
//               { backgroundColor: badgeColor },
//             ]}
//           >
//             <Text style={styles.badgeText}>
//               {relation}
//             </Text>
//           </View>

//         </View>

//       </View>


//       {/* =========================
//           SIZE
//       ========================== */}

//       <View style={styles.sizeRow}>

//         <Text style={styles.ruler}>
//           📏
//         </Text>

//         <View style={styles.sizeContent}>

//           <Text style={styles.valueText}>
//             {size}
//           </Text>

//           <Text style={styles.labelText}>
//             SIZE
//           </Text>

//         </View>

//       </View>


//       {/* =========================
//           DIVIDER
//       ========================== */}

//       <View style={styles.divider} />


//       {/* =========================
//           LAST SCANNED
//       ========================== */}

//       <View style={styles.bottomRow}>

//         <View style={styles.scannedContainer}>

//           <Calender
//             width={27}
//             height={27}
//           />

//           <View style={styles.scannedTextContainer}>

//             <Text
//               style={styles.valueText}
//               numberOfLines={1}
//             >
//               {lastScanned}
//             </Text>

//             <Text style={styles.labelText}>
//               LAST SCANNED
//             </Text>

//           </View>

//         </View>


//         <TouchableOpacity
//           activeOpacity={0.75}
//           onPress={onPress}
//           style={[
//             styles.arrowButton,
//             { backgroundColor: accentColor },
//           ]}
//         >
//           <Arrow11
//             width={17}
//             height={17}
//           />
//         </TouchableOpacity>

//       </View>

//     </View>
//   );
// };

// export default FamilyProfileCard;


// const styles = StyleSheet.create({

//   // ==========================================
//   // CARD
//   // ==========================================

//   card: {
//     width: '48%',
//     height: 220,

//     backgroundColor: '#FFFFFF',

//     borderRadius: 20,

//     borderWidth: 1,
//     borderColor: '#DEDFDA',

//     paddingHorizontal: 18,
//     paddingTop: 18,
//     paddingBottom: 16,

//     overflow: 'hidden',

//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 5,
//     },
//     shadowOpacity: 0.06,
//     shadowRadius: 9,

//     elevation: 3,
//   },


//   // ==========================================
//   // CORNER DECORATION
//   // ==========================================

//   cornerDecoration: {
//     position: 'absolute',

//     top: -22,
//     right: -22,

//     width: 115,
//     height: 125,

//     borderBottomLeftRadius: 90,

//     opacity: 0.7,
//   },

//   leafContainer: {
//     position: 'absolute',

//     top: 4,
//     right: -1,

//     zIndex: 1,
//   },


//   // ==========================================
//   // PROFILE
//   // ==========================================

//   profileRow: {
//     flexDirection: 'row',
//     alignItems: 'center',

//     zIndex: 2,
//   },


//   // ==========================================
//   // AVATAR
//   // ==========================================

//   avatarOuter: {
//     width: 72,
//     height: 72,

//     borderRadius: 36,

//     borderWidth: 2,
//     borderColor: '#858984',

//     padding: 3,

//     backgroundColor: '#FFFFFF',

//     justifyContent: 'center',
//     alignItems: 'center',

//     flexShrink: 0,
//   },

//   avatar: {
//     width: '100%',
//     height: '100%',

//     borderRadius: 33,

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   avatarText: {
//     fontSize: 31,
//     fontWeight: '400',

//     color: '#FFFFFF',
//   },


//   // ==========================================
//   // NAME / RELATION
//   // ==========================================

//   profileInfo: {
//     marginLeft: 14,

//     alignItems: 'flex-start',

//     flex: 1,

//     paddingRight: 38,
//   },

//   name: {
//     fontFamily: 'serif',

//     fontSize: 25,
//     lineHeight: 30,

//     fontWeight: '500',

//     color: '#171714',

//     marginBottom: 5,
//   },

//   badge: {
//     minWidth: 48,

//     borderRadius: 20,

//     paddingHorizontal: 12,
//     paddingVertical: 4,

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   badgeText: {
//     fontSize: 9,

//     fontWeight: '500',

//     color: '#51483E',
//   },


//   // ==========================================
//   // SIZE
//   // ==========================================

//   sizeRow: {
//     flexDirection: 'row',
//     alignItems: 'center',

//     marginTop: 15,
//   },

//   ruler: {
//     width: 35,

//     fontSize: 23,

//     marginRight: 8,

//     transform: [
//       {
//         rotate: '-4deg',
//       },
//     ],
//   },

//   sizeContent: {
//     justifyContent: 'center',
//   },

//   valueText: {
//     fontSize: 12,

//     lineHeight: 16,

//     fontWeight: '600',

//     color: '#4A4A48',
//   },

//   labelText: {
//     fontSize: 7,

//     lineHeight: 10,

//     fontWeight: '400',

//     letterSpacing: 1.3,

//     color: '#97958E',

//     marginTop: 2,
//   },


//   // ==========================================
//   // DIVIDER
//   // ==========================================

//   divider: {
//     height: 1,

//     backgroundColor: '#DFE0DC',

//     marginTop: 11,
//   },


//   // ==========================================
//   // BOTTOM
//   // ==========================================

//   bottomRow: {
//     flexDirection: 'row',

//     alignItems: 'center',
//     justifyContent: 'space-between',

//     marginTop: 10,
//   },

//   scannedContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',

//     flex: 1,

//     minWidth: 0,
//   },

//   scannedTextContainer: {
//     marginLeft: 11,

//     flex: 1,

//     minWidth: 0,
//   },


//   // ==========================================
//   // ARROW
//   // ==========================================

//   arrowButton: {
//     width: 48,
//     height: 48,

//     borderRadius: 24,

//     alignItems: 'center',
//     justifyContent: 'center',

//     marginLeft: 8,

//     flexShrink: 0,
//   },

// });