import { useState, useRef } from 'react';
import { Animated, LayoutAnimation } from 'react-native';

export function useExpandableCard(defaultExpanded: boolean = false) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const rotateAnim = useRef(new Animated.Value(defaultExpanded ? 1 : 0)).current;

  const toggleExpanded = () => {
    const willExpand = !expanded;
    
    LayoutAnimation.configureNext(
      LayoutAnimation.create(
        250,
        LayoutAnimation.Types.easeInEaseOut,
        LayoutAnimation.Properties.opacity
      )
    );

    Animated.timing(rotateAnim, {
      toValue: willExpand ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();

    setExpanded(willExpand);
  };

  const chevronRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  return {
    expanded,
    toggleExpanded,
    chevronRotation,
  };
}
