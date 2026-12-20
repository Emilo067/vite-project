import {type ChangeEvent, useState} from 'react'
import './App.css'
import {Categories, type Product} from "./store/types.ts";
import {data} from "./store/data.ts";
import {Select} from "./shared/ui/select/Select.tsx";

type SortCategory = typeof Categories[keyof typeof Categories]

type SortPrice = 'High to low' | 'Low to high' | 'Default'

function App() {
    const [value, setValue] = useState<string>('')
    const [sortPrice, setSortPrice] = useState<SortPrice>('Default')
    const [category, setCategory] = useState<SortCategory>(Categories.all)
    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
        setValue(event.currentTarget.value)
    }

    const onChangeSortCategory = (event: ChangeEvent<HTMLSelectElement>) => {
        if (event.currentTarget.value === Categories.all) {
            setCategory(Categories.all)
        } else if (event.currentTarget.value === Categories.electronics) {
            setCategory(Categories.electronics)
        } else {
            setCategory(Categories.furniture)
        }
    }

    const onChangeSortPrice = (event: ChangeEvent<HTMLSelectElement>) => {
        if (event.currentTarget.value === 'Default') {
            setSortPrice('Default')
        } else if (event.currentTarget.value === 'Low to high') {
            setSortPrice('Low to high')
        } else {
            setSortPrice('High to low')
        }
    }

    const onReset = () => {
        setSortPrice('Default')
        setCategory(Categories.all)
        setValue('')
    }

    const filteredProducts: Product[] = data
        .filter(pr => pr.name.toLowerCase().includes(value.toLowerCase()))
        .filter(pr => category === Categories.all || pr.category === category)
        .sort((a, b) => {
            if (sortPrice === 'High to low') {
                return b.price - a.price
            } else if (sortPrice === 'Low to high') {
                return a.price - b.price
            } else {
                return 0
            }
        }
    )

    return (
        <div>
            <input type="text" onChange={onChangeHandler} value={value}/>
            <div>Количество найденных товаров: {filteredProducts.length}</div>
            <Select onChange={onChangeSortCategory} value={category}>
                <option value={Categories.all}>All categories</option>
                <option value={Categories.electronics}>Electronics</option>
                <option value={Categories.furniture}>Furniture</option>
            </Select>
            <Select onChange={onChangeSortPrice} value={sortPrice}>
                <option value="Default">Default</option>
                <option value="Low to high">Low to high</option>
                <option value="High to low">High to low</option>
            </Select>

            <div>
                {!filteredProducts.length ? <span>Товары не найдены</span> :
                    <ul>
                        {filteredProducts.map((product) => (
                            <li key={product.id}>{product.name} - ({product.category}) - {product.price}$</li>
                        ))}
                    </ul>
                }
            </div>

            <button onClick={onReset}>Reset filters</button>
        </div>

    )
}

export default App
