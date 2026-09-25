import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import DownArrow from '../assets/Icons/DownArrow.svg';


const CustomerReviews = () => {

  const [isOpen, setIsOpen] = useState(true);


  const ratingData = [
    { star: 5, percentage: 85 },
    { star: 4, percentage: 10 },
    { star: 3, percentage: 3 },
    { star: 2, percentage: 1 },
    { star: 1, percentage: 1 },
  ];


  const reviews = [
    {
      id: 1,
      name: 'Aishwarya R.',
      date: 'Oct 12, 2024',
      rating: 5,

      // Replace with your actual image
      image: require('../assets/Images/girll.png'),

      review:
        'The embroidery is exquisitely detailed, far more beautiful in person! The silk has an extremely rich weight and perfect sheen.',
    },

    {
      id: 2,
      name: 'Meera K.',
      date: 'Sep 28, 2024',
      rating: 4,

      // Replace with your actual image
      image: require('../assets/Images/meera.png'),

      review:
        'A true masterwork. Fits perfectly according to the size guide. Minus one star only because delivery took two extra days.',
    },
  ];


  return (
    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <TouchableOpacity
        style={styles.header}
        activeOpacity={0.7}
        onPress={() => setIsOpen(!isOpen)}
      >

        <Text style={styles.heading}>
          Customer Reviews
        </Text>

        <Text
          style={[
            styles.chevron,
            !isOpen && styles.chevronClosed,
          ]}
        >
          <DownArrow/>
        </Text>

      </TouchableOpacity>


      {isOpen && (
        <>

          {/* ================= RATING SUMMARY ================= */}

          <View style={styles.ratingSection}>


            {/* LEFT TOTAL RATING */}

            <View style={styles.totalRating}>

              <Text style={styles.ratingNumber}>
                4.8
              </Text>

              <Text style={styles.outOf}>
                out of 5
              </Text>

            </View>


            {/* RIGHT RATING BARS */}

            <View style={styles.ratingBars}>

              {ratingData.map((item) => (

                <View
                  key={item.star}
                  style={styles.ratingRow}
                >

                  <Text style={styles.starNumber}>
                    {item.star}
                  </Text>

                  <Text style={styles.starIcon}>
                    ☆
                  </Text>


                  {/* Progress Bar */}

                  <View style={styles.progressTrack}>

                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${item.percentage}%`,
                        },
                      ]}
                    />

                  </View>


                  <Text style={styles.percentage}>
                    {item.percentage}%
                  </Text>

                </View>

              ))}

            </View>

          </View>


          {/* ================= REVIEWS ================= */}

          <View style={styles.reviewsContainer}>

            {reviews.map((item) => (

              <View
                key={item.id}
                style={styles.reviewCard}
              >

                {/* Reviewer Header */}

                <View style={styles.reviewHeader}>

                  <View style={styles.userInfo}>

                    <Image
                      source={item.image}
                      style={styles.avatar}
                    />


                    <View>

                      <Text style={styles.userName}>
                        {item.name}
                      </Text>

                      <Text style={styles.date}>
                        {item.date}
                      </Text>

                    </View>

                  </View>


                  {/* Stars */}

                  <View style={styles.reviewStars}>

                    {[1, 2, 3, 4, 5].map((star) => (

                      <Text
                        key={star}
                        style={[
                          styles.reviewStar,

                          star > item.rating &&
                            styles.emptyStar,
                        ]}
                      >
                        ☆
                      </Text>

                    ))}

                  </View>

                </View>


                {/* Review Text */}

                <Text style={styles.reviewText}>
                  {item.review}
                </Text>

              </View>

            ))}

          </View>

        </>
      )}

    </View>
  );
};


export default CustomerReviews;


const styles = StyleSheet.create({

  /* ================= CONTAINER ================= */

  container: {
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,

    borderBottomWidth: 1,
    borderBottomColor: '#EEEAE5',
  },


  /* ================= HEADER ================= */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },


  heading: {
    fontSize: 20,
    lineHeight: 32,
    fontFamily:"serif",
    color: '#211E1B',

    // Your Dresside luxury font
    // fontFamily: 'CormorantGaramond-SemiBold',
  },


  chevron: {
    fontSize: 30,

    color: '#1F252B',

    transform: [
      { rotate: '0deg' },
    ],
  },


  chevronClosed: {
    transform: [
      { rotate: '180deg' },
    ],
  },


  /* ================= RATING ================= */

  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 25,
  },


  /* TOTAL */

  totalRating: {
    width: 95,
  },


  ratingNumber: {
    fontSize: 50,
    lineHeight: 52,
    fontFamily:"serif",
    color: '#181512',

    // fontFamily: 'CormorantGaramond-Medium',
  },


  outOf: {
    marginTop: 3,

    fontSize: 13,

    color: '#88837E',
  },


  /* RATING BARS */

  ratingBars: {
    flex: 1,

    gap: 8,
  },


  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },


  starNumber: {
    width: 20,

    fontSize: 13,

    color: '#55514D',
  },


  starIcon: {
    width: 23,

    fontSize: 19,
    lineHeight: 19,

    color: '#FFA329',

    fontWeight: '700',
  },


  progressTrack: {
    flex: 1,

    height: 5,

    backgroundColor: '#EEEAE5',

    borderRadius: 10,

    overflow: 'hidden',
  },


  progressFill: {
    height: '100%',

    backgroundColor: '#FFA329',

    borderRadius: 10,
  },


  percentage: {
    width: 42,

    textAlign: 'right',

    fontSize: 13,

    color: '#89847F',
  },


  /* ================= REVIEWS ================= */

  reviewsContainer: {
    marginTop: 26,

    gap: 18,
  },


  reviewCard: {
    borderWidth: 1,
    borderColor: '#E7E1DA',

    borderRadius: 10,

    paddingHorizontal: 16,
    paddingVertical: 19,

    backgroundColor: '#FFFFFF',
  },


  /* REVIEW HEADER */

  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },


  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },


  avatar: {
    width: 42,
    height: 42,

    borderRadius: 21,

    marginRight: 12,
  },


  userName: {
    fontSize: 18,
    fontFamily:"serif",
    color: '#211E1B',

    // fontFamily: 'CormorantGaramond-Medium',
  },


  date: {
    marginTop: 3,

    fontSize: 12,

    color: '#8B8681',
  },


  /* STARS */

  reviewStars: {
    flexDirection: 'row',
    alignItems: 'center',
  },


  reviewStar: {
    fontSize: 20,
    lineHeight: 21,

    color: '#FFA329',

    fontWeight: '700',
  },


  emptyStar: {
    color: '#DEDAD5',
  },


  /* REVIEW TEXT */

  reviewText: {
    marginTop: 18,

    fontSize: 13,
    lineHeight: 22,

    color: '#66615D',
  },

});