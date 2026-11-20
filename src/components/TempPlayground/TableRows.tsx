import { useMemo, useState } from "react"
import type { User } from './types.ts'

interface TableRowsProps {
    data: User[]
}

const [NAME, OCCUPATION, AGE] = ['name', 'occupation', 'age'] as const
const ASC = 'Asc', DESC = 'Desc';

function TableRows({ data }: TableRowsProps) {

    type SortOrder = typeof ASC | typeof DESC
    type SortableKey = Exclude<keyof User, 'id'>
    const [sortCol, setSortCol] = useState<SortableKey | null>(null)
    const [sortOrder, setSordOrder] = useState<SortOrder | null>(null)
    const rows = useMemo(() => {
        if (!sortCol || !sortOrder) return data
        const dir = sortOrder === ASC ? 1 : -1
        const sorted = [...data].sort((a, b) => {
            const x = a[sortCol]
            const y = b[sortCol]
            const res = typeof x === 'number' && typeof y === 'number'
                ? x - y
                : String(x).localeCompare(String(y))
            return res * dir
        })
        return sorted
    }, [data, sortCol, sortOrder])

    function sortBy(sortKey: SortableKey) {
        if (!sortOrder || sortOrder == DESC || sortCol != sortKey) {
            setSordOrder(ASC)
        } else {
            setSordOrder( DESC)
        }
        setSortCol(sortKey)
    }

    return (
        <table>
            <caption>Users</caption>
            <thead>
                <tr>
                    <th scope="col" onClick={() => sortBy(NAME)}>Name</th>
                    <th scope="col" onClick={() => sortBy(AGE)}>Age</th>
                    <th scope="col" onClick={() => sortBy(OCCUPATION
                    )}>Occupation</th>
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
