import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Check from '../assets/Icons/Check.svg';
import MeasurementDetailsCard, { SavedProfile } from './MeasurementDetailsCard';

export interface SavedProfilesProps {
  onAddProfile?: () => void;
  onProfileSelect?: (profile: SavedProfile) => void;
  onEditProfile?: (profile: SavedProfile) => void;
  onRescanProfile?: (profile: SavedProfile) => void;
}

const SavedProfiles: React.FC<SavedProfilesProps> = ({
  onAddProfile,
  onProfileSelect,
  onEditProfile,
  onRescanProfile,
}) => {
  const [selectedId, setSelectedId] = useState('1');

  const profiles: SavedProfile[] = [
    {
      id: '1',
      name: 'Priya',
      fullName: 'Priya Sharma',
      relation: 'Me',
      initial: 'P',
      height: 165,
      lastScanned: '07 Sep 2026',
      measurements: {
        bust: 90,
        waist: 72,
        hips: 98,
        shoulder: 38,
        sleeve: 57,
        inseam: 76,
      },
    },
    {
      id: '2',
      name: 'Ananya',
      fullName: 'Ananya Sharma',
      relation: 'Spouse',
      initial: 'A',
      height: 160,
      lastScanned: '05 Sep 2026',
      measurements: {
        bust: 86,
        waist: 70,
        hips: 94,
        shoulder: 36,
        sleeve: 55,
        inseam: 73,
      },
    },
    {
      id: '3',
      name: 'Rajesh',
      fullName: 'Rajesh Sharma',
      relation: 'Father',
      initial: 'R',
      height: 172,
      lastScanned: '02 Sep 2026',
      measurements: {
        bust: 102,
        waist: 90,
        hips: 100,
        shoulder: 45,
        sleeve: 62,
        inseam: 80,
      },
    },
    {
      id: '4',
      name: 'Rohan',
      fullName: 'Rohan Sharma',
      relation: 'Kid',
      initial: 'R',
      height: 125,
      lastScanned: '01 Sep 2026',
      measurements: {
        bust: 65,
        waist: 58,
        hips: 70,
        shoulder: 30,
        sleeve: 42,
        inseam: 55,
      },
    },
  ];

  const handleSelect = (profile: SavedProfile) => {
    setSelectedId(profile.id);
    onProfileSelect?.(profile);
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.heading}>
          {profiles.length} Saved Profiles
        </Text>

        <TouchableOpacity onPress={onAddProfile} activeOpacity={0.7}>
          <Text style={styles.addProfile}>
            + Add profile
          </Text>
        </TouchableOpacity>
      </View>

      {/* PROFILE GRID */}
      <View style={styles.grid}>
        {profiles.map((profile) => {
          const isSelected = selectedId === profile.id;

          return (
            <TouchableOpacity
              key={profile.id}
              activeOpacity={0.8}
              onPress={() => handleSelect(profile)}
              style={[
                styles.profileCard,
                isSelected && styles.selectedCard,
              ]}
            >
              {/* AVATAR */}
              <View
                style={[
                  styles.avatar,
                  isSelected && styles.selectedAvatar,
                ]}
              >
                <Text
                  style={[
                    styles.avatarText,
                    isSelected && styles.selectedAvatarText,
                  ]}
                >
                  {profile.initial}
                </Text>
              </View>

              {/* NAME & RELATION */}
              <View style={styles.profileInfo}>
                <Text
                  style={styles.profileName}
                  numberOfLines={1}
                >
                  {profile.name}
                </Text>

                <Text style={styles.relation}>
                  {profile.relation}
                </Text>
              </View>

              {/* SELECTED TICK */}
              {isSelected && (
                <Check width={18} height={18} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <MeasurementDetailsCard
        profile={profiles.find(profile => profile.id === selectedId)}
        onEdit={(profile) => {
          onEditProfile?.(profile);
        }}
        onRescan={(profile) => {
          onRescanProfile?.(profile);
        }}
      />
    </View>
  );
};

export default SavedProfiles;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  heading: {
    fontSize: 20,
    fontFamily: 'serif',
    color: '#25211F',
  },
  addProfile: {
    fontSize: 14,
    fontWeight: '600',
    color: '#004D35',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  profileCard: {
    width: '48%',
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EACB98',
    borderRadius: 12,
  },
  selectedCard: {
    backgroundColor: '#E8F0EB',
    borderWidth: 1.5,
    borderColor: '#004D35',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 28,
    marginLeft: -4,
    backgroundColor: '#F4F1EA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  selectedAvatar: {
    backgroundColor: '#004D35',
  },
  avatarText: {
    fontSize: 18,
    fontFamily: 'serif',
    color: '#A37D43',
  },
  selectedAvatarText: {
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#25211F',
  },
  relation: {
    fontSize: 13,
    color: '#77736E',
  },
});
