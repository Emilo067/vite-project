import {type ChangeEvent, useState} from 'react'
import './App.css'
import {Categories, type Product} from "./store/types.ts";
import {data} from "./store/data.ts";
import {Select} from "./shared/ui/select/Select.tsx";

type SortPrice = 'High to low' | 'Low to high' | 'Default'
type SortCategory = Categories.electronics | Categories.furniture | Categories.all

function App() {
    const [products, setProducts] = useState<Product[]>(data)
    const [sortPrice, setSortPrice] = useState<SortPrice>('Default')
    const [category, setCategory] = useState<SortCategory>(Categories.all)
    const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
        if (!event.currentTarget.value.length) {
            setProducts(data)
            return
        }
        setProducts(products.filter((product) => product.name.includes(event.currentTarget.value)))
    }

    const onChangeSortCategory = (event: ChangeEvent<HTMLSelectElement>) => {
      if(event.currentTarget.value === Categories.all) {
        setCategory(Categories.all)
        setProducts(data)
      } else if (event.currentTarget.value === Categories.electronics) {
          setCategory(Categories.electronics)
        setProducts(data.filter(pr => pr.category === Categories.electronics))
      } else {
          setCategory(Categories.furniture)
        setProducts(data.filter(pr => pr.category === Categories.furniture))
      }
    }

    const onChangeSortPrice = (event: ChangeEvent<HTMLSelectElement>) => {
      if(event.currentTarget.value === 'Default') {
          setSortPrice('Default')
        setProducts(data)
      } else if (event.currentTarget.value === 'Low to high') {
          setSortPrice('Low to high')
        const products = [...data].sort((a, b) =>
            a.price - b.price)
        setProducts(products)
      } else {
          setSortPrice('High to low')
        const products = [...data].sort((a, b) =>
            b.price - a.price)
        setProducts(products)
      }
    }

    const onReset = () => {
        setSortPrice('Default')
        setCategory(Categories.all)
        setProducts(data)
    }

    return (
        <div>
            <input type="text" onChange={onChangeHandler}/>
            <div>Количество найденных товаров: {products.length}</div>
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
                {!products.length ? <span>Товары не найдены</span> : products.map((product) => (
                    <li key={product.id}>{product.name} - ({product.category})</li>
                ))}
            </div>

            <button onClick={onReset}>Reset filters</button>
        </div>

    )
}

export default App
