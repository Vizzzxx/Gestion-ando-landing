import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const ScrollReveal = ({ children, className = "", direction = "right" }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // Map scroll progress based on direction
    // Only animate entrance (0 -> 0.3), then stay in place

    const xInput = [0, 0.3];
    const xOutput = direction === "right" ? [100, 0] :
        direction === "left" ? [-100, 0] :
            [0, 0];

    const yInput = [0, 0.3];
    const yOutput = direction === "bottom" ? [100, 0] :
        [0, 0];

    const x = useTransform(scrollYProgress, xInput, xOutput);
    const y = useTransform(scrollYProgress, yInput, yOutput);
    // Opacity: Fade in from 0 to 0.3, then stay visible
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    return (
        <motion.div
            ref={ref}
            style={{ x, y, opacity }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
