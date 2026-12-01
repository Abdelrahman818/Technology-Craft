"use client";

import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

function getMotionProps(props, shouldReduceMotion) {
  if (!shouldReduceMotion) return props;

  const {
    animate,
    exit,
    initial,
    layout,
    layoutId,
    transition,
    variants,
    whileDrag,
    whileFocus,
    whileHover,
    whileInView,
    whileTap,
    ...staticProps
  } = props;

  return staticProps;
}

export const ClientMotionDiv = forwardRef(function ClientMotionDiv(props, ref) {
  const shouldReduceMotion = useReducedMotion();
  return <motion.div ref={ref} {...getMotionProps(props, shouldReduceMotion)} />;
});

export const ClientMotionArticle = forwardRef(function ClientMotionArticle(props, ref) {
  const shouldReduceMotion = useReducedMotion();
  return <motion.article ref={ref} {...getMotionProps(props, shouldReduceMotion)} />;
});
