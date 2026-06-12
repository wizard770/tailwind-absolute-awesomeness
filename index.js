const plugin = require("tailwindcss/plugin");

const tailwindAbsoluteAwesomeness = plugin(function ({
  addUtilities,
  matchUtilities,
  theme,
}) {
  const newUtilities = {
    ".absolute-center-top": {
      position: "absolute",
      top: 0,
      left: "50%",
      translate: "-50%",
    },
    ".absolute-center-bottom": {
      position: "absolute",
      bottom: 0,
      left: "50%",
      translate: "-50%",
    },
    ".absolute-center-left": {
      position: "absolute",
      left: 0,
      top: "50%",
      translate: "0 -50%",
    },
    ".absolute-center-right": {
      position: "absolute",
      right: 0,
      top: "50%",
      translate: "0 -50%",
    },
    ".absolute-center": {
      position: "absolute",
      top: "50%",
      left: "50%",
      translate: "-50% -50%",
    },
    ".fixed-center": {
      position: "fixed",
      top: "50%",
      left: "50%",
      translate: "-50% -50%",
    },
  };

  addUtilities(newUtilities, ["responsive", "hover"]);

  const spacing = theme("spacing");

  function createUtilityFn(name) {
    return (value) => {
      const styles = {};

      if (name.startsWith("a")) {
        styles.position = "absolute";
      }
      if (name.startsWith("f")) {
        styles.position = "fixed";
      }

      if (name.includes("t")) {
        styles.top = value;
      }
      if (name.includes("b")) {
        styles.bottom = value;
      }
      if (name.includes("l")) {
        styles.left = value;
      }
      if (name.includes("r")) {
        styles.right = value;
      }

      return styles;
    };
  }

  const positions = ["atl", "atr", "abl", "abr", "ftl", "ftr", "fbl", "fbr"];

  const newMatchUtilities = positions.reduce((acc, item) => {
    acc[item] = createUtilityFn(item);
    return acc;
  }, {});

  matchUtilities(newMatchUtilities, {
    values: spacing,
  });

  const newAddUtilities = positions.reduce((acc, item) => {
    acc[`.${item}`] = { [`@apply ${item}-0`]: {} };
    return acc;
  }, {});

  addUtilities(newAddUtilities);
});

module.exports = tailwindAbsoluteAwesomeness;
module.exports.default = tailwindAbsoluteAwesomeness;
