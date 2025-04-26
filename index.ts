import plugin from 'tailwindcss/plugin'

export default plugin(function ({ addUtilities, matchUtilities, theme }) {
  const newUtilities = {
    '.absolute-center-top': {
      position: 'absolute',
      top: 0,
      left: '50%',
      translate: '-50%',
    },
    '.absolute-center-bottom': {
      position: 'absolute',
      bottom: 0,
      left: '50%',
      translate: '-50%',
    },
    '.absolute-center-left': {
      position: 'absolute',
      left: 0,
      top: '50%',
      translate: '0 -50%',
    },
    '.absolute-center-right': {
      position: 'absolute',
      right: 0,
      top: '50%',
      translate: '0 -50%',
    },
    '.absolute-center': {
      position: 'absolute',
      top: '50%',
      left: '50%',
      translate: '-50% -50%',
    },
    '.fixed-center': {
      position: 'fixed',
      top: '50%',
      left: '50%',
      translate: '-50% -50%',
    },
  }

  // @ts-expect-error literally dont know :shrug:
  addUtilities(newUtilities, ['responsive', 'hover'])

  //
  //
  //
  const spacing = theme('spacing')

  function createUtilityFn(name: string) {
    return (value: string) => {
      const styles: { [key: string]: string } = {}

      if (name.startsWith('a')) { styles['position'] = 'absolute' }
      if (name.startsWith('f')) { styles['position'] = 'fixed' }

      if (name.includes('t')) { styles['top'] = value }
      if (name.includes('b')) { styles['bottom'] = value }
      if (name.includes('l')) { styles['left'] = value }
      if (name.includes('r')) { styles['right'] = value }

      return styles
    }
  }

  const array = ['atl', 'atr', 'abl', 'abr', 'ftl', 'ftr', 'fbl', 'fbr']

  // todo: fix any type
  const newMatchUtilities = array.reduce((acc: Record<string, any>, item) => {
    acc[item] = createUtilityFn(item)
    return acc
  }, {})

  matchUtilities(
    newMatchUtilities,
    {
      values: spacing,
    },
  )

  //
  //
  //
  // todo: fix any type
  const newAddUtilities = array.reduce((acc: Record<string, any>, item) => {
    acc[`.${item}`] = { [`@apply ${item}-0`]: {} }
    return acc
  }, {})

  addUtilities(newAddUtilities)
})
