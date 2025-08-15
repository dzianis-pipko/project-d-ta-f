import styles from './OrderForm.module.scss'
import React from 'react'

interface IProps {
    onSubmit: ({
        name,
        email,
    }: {
        name: string
        email: string
    }) => Promise<void>
}
export const OrderForm = ({ onSubmit }: IProps) => {
    // TODO: add typings
    const onSubmitClick = async (e: any) => {
        e.preventDefault()
        await onSubmit({
            name: e.target[0].value,
            email: e.target[1].value,
        })

        e.target.reset()
    }

    return (
        <form className={styles.form} onSubmit={onSubmitClick}>
            <input type={'text'} placeholder={'Full Name'} required />
            <input
                type={'email'}
                placeholder={'Enter Email Address'}
                required
            />
            <button className={styles.modalButton} type={'submit'}>
                Reserve
            </button>
        </form>
    )
}
