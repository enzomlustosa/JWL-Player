import styles from './GlowButton.module.css'

function GlowButton({ children, onClick, type = 'button' }) {
    return (
        <button type={type} onClick={onClick} className={styles.glowButton}>
            {children}
        </button>
    )
}

export default GlowButton
