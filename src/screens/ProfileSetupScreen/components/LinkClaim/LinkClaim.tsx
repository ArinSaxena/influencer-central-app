import { Text, TextInput } from 'react-native';
import React from 'react';
import { LinkClaimProps } from './LinkClaim.types';
import { styles } from './LinkClaim.styles';

const LinkClaim: React.FC<LinkClaimProps> = () => {
  return (
    <>
      <Text style={styles.title}>Claim your link to social media</Text>
      <TextInput
        placeholder="www.linkimp.com /@"
        style={styles.input}
        placeholderTextColor="#999"
      />
      <Text style={styles.helperText}>This will be shown on your profile</Text>
    </>
  );
};

export default LinkClaim;
