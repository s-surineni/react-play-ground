import { useMemo, useState } from "react"
import type { User } from './types.ts'

interface TableRowsProps {
    data: User[]
}

const [NAME, OCCUPATION, AGE] = ['name', 'occupation', 'age'] as const
const ASC = 'Asc', DESC = 'Desc';
type SortOrder = typeof ASC | typeof DESC
type SortableKey = Exclude<keyof User, 'id'>

function TableRows({ data }: TableRowsProps) {


    const [sortCol, setSortCol] = useState<SortableKey | null>(null)
    const [sortOrder, setSordOrder] = useState<SortOrder>(ASC)
    const rows = useMemo(() => {
        if (!sortCol) return data
        const dir = sortOrder === ASC ? 1 : -1
        return [...data].sort((a, b) => {
            const x = a[sortCol]
            const y = b[sortCol]
            const res = typeof x === 'number' && typeof y === 'number'
                ? x - y
                : String(x).localeCompare(String(y))
            return res * dir
        })
    }, [data, sortCol, sortOrder])

    function sortBy(sortKey: SortableKey) {
        setSordOrder(sortKey === sortCol && sortOrder === ASC ? DESC : ASC)
        setSortCol(sortKey)
    }

    return (
        <table>
            <caption>Users</caption>
            <thead>
                <tr>
                    <th scope="col"><button type="button" onClick={() => sortBy(NAME)}>Name</button></th>
                    <th scope="col" ><button type="button" onClick={() => sortBy(AGE)}>Age</button></th>
                    <th scope="col" ><button type="button" onClick={() => sortBy(OCCUPATION
                    )}>Occupation</button></th>
                </tr>
            </thead>
            <tbody>
                {data.length === 0 ? (
                    <tr>
                        <td colSpan={3}>No users found</td>
                    </tr>
                ) : (
                    rows.map(({ id, name, age, occupation }) => (
                        <tr key={id}>
                            <td>{name}</td>
                            <td>{age}</td>
                            <td>{occupation}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )
}

export default TableRows;
