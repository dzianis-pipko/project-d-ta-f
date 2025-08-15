import { Input } from '../Input'
import { Tag } from '../Tag'
import { tabs } from './const'
import style from './Price.module.scss'

const Price = ({ register }: any) => {
    return (
        <div className={style.price}>
            <ul className={style.tabs}>
                {tabs.map((tab) => (
                    <li key={tab.value}>
                        <Tag
                            name={tab.name}
                            isSelected={false}
                            /* onClick={() => {}} */
                            register={register}
                        />
                    </li>
                ))}
            </ul>
            <div className={style.inputs}>
                <Input placeholder="Min" />
                <Input placeholder="Max" />
            </div>
        </div>
    )
}

export default Price
