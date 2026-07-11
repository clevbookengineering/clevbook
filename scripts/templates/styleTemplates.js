
export const styleTemplates = {
  clickableElements: {
    pressable: {
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 20,
      minHeight: 44,
      minWidth: 132,
    },
  },
  containers: {
    parentContainers: {
      flexed: {
        mutlilinear: {
          fixed: {
            alignItems: "center",
            justifyContent: "center",
            minHeight: 440,
            magin: 0,
            padding: 10,
          },
          flexible: {
            alignItems: "flex-start",
            justifyContent: "center",
            magin: 0,
            padding: 10,
          },
        },
      },
      blocked: {
        alignItems: "flex-start",
        justifyContent: "flex-start",
        minHeight: 440,
        margin: 0,
        padding: 5,
      },
    },
    childContainers: {
      linear: {
        alignItems: "flex-start",
        justifyContent: "flex-start",
        minHeight: 40,
        magin: 0,
        padding: 0,
      },
    },
  },
};
