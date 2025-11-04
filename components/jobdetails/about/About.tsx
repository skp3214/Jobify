import React from 'react';
import { Text, View } from "react-native";
import { JobAboutProps } from "../../../types";
import styles from "./about.style";

const About = ({ info }: JobAboutProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.headText}>About the job:</Text>

      <View style={styles.contentBox}>
        <Text style={styles.contextText}>{info}</Text>
      </View>
    </View>
  );
};

export default About;