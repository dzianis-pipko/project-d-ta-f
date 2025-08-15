import style from './Input.module.scss'

const Input = ({ placeholder }: { placeholder: string }) => {
    return <input className={style.input} placeholder={placeholder} />
}

export default Input
