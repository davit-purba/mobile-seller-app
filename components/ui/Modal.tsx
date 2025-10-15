import React from "react";
import { StyleSheet, View, Text, Button, Pressable } from "react-native";
import RNModal from "react-native-modal";
import { AntDesign } from '@expo/vector-icons';

type ModalProps = {
  isVisible: boolean;
  children: React.ReactNode;
  [x: string]: any;
};

export const Modal = ({
  isVisible = false,
  children,
  ...props
}: ModalProps) => {
  return (
    <RNModal
      isVisible={isVisible}
      animationInTiming={400}
      animationOutTiming={500}
      useNativeDriver={true}
      style={styles.bottomHalf}
      {...props}
    >
      {children}
    </RNModal>
  );
};

const  ModalClose = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.closeModal}>{children}</View>
);

const ModalContainer = ({ children }: { children: React.ReactNode }) => (
  <View style={styles.container}>{children}
  </View>
);

const ModalHeader = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.header}>{children}</View>
);

const ModalBody = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.body}>{children}</View>
);

const ModalFooter = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.footer}>{children}</View>
);

const styles = StyleSheet.create({
  bottomHalf: {
    margin: 0,
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: "#ffffff",
    height: 500,
  },
  header: {
    alignItems: "flex-start",
  },
  closeModal: {
    marginTop: 4,
    marginRight: 4,
  },
  text: {
    paddingTop: 10,
    textAlign: "center",
    fontSize: 24,
  },
  body: {
    justifyContent: "center",
  },
  footer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    flexDirection: "row",
  },
});

Modal.Close = ModalClose;
Modal.Header = ModalHeader;
Modal.Container = ModalContainer;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
