import styles from './TitleComponent.module.scss'
import React from 'react'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import { useRouter } from 'next/router'

interface IProps {
    title: string
    isButtonLink: boolean
}

export const TitleComponent = ({ title, isButtonLink }: IProps) => {
    const { push } = useRouter()

    return (
        <div className={styles.header}>
            <span className={styles.title}>{title}</span>
            {isButtonLink && (
                <DefaultButton
                    onClick={() => {
                        push('/news')
                    }}
                    mode={'grayBlack'}
                    size={'md'}
                >
                    {'VIEW ALL'}
                </DefaultButton>
            )}
        </div>
    )
}
