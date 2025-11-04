import React from 'react';
import { Image, Linking, Text, TouchableOpacity, View } from "react-native";
import { icons } from "../../../constants";
import { JobFooterProps } from "../../../types";
import styles from "./footer.style";

const Footer = ({ url }: JobFooterProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.likeBtn}>
        <Image
          source={icons.heartOutline}
          resizeMode='contain'
          style={styles.likeBtnImage}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.applyBtn}
        onPress={() => Linking.openURL(url)}
      >
        <Text style={styles.applyBtnText}>Apply for job</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Footer;