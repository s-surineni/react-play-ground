import { useMemo, useState } from "react"
import type { User } from './types.ts'

interface TableRowsProps {
    data: User[]
}


const ASC = 'Asc', DESC = 'Desc';
type SortOrder = typeof ASC | typeof DESC
type SortableKey = Exclude<keyof User, 'id'>
const COLUMNS: {key: SortableKey, label: string}[] = [
  {key: 'name', label: 'Name'},
  {key: 'age', label: 'Age'},
  {key: 'occupation', label: 'Occupation'}
]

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
                {COLUMNS.map(aCol => {
                  const isActiveCol = aCol.key == sortCol
                  const ariaSort = isActiveCol? sortOrder === ASC? 'ascending': 'descending': 'none'
                  return <th key={aCol.key} scope="col" aria-sort={ariaSort}><button type="button" onClick={() => sortBy(aCol.key)}>{aCol.label}
                                                                               <span aria-hidden="true">{isActiveCol? sortOrder==ASC?' ▲' : ' ▼':''}</span></button></th>})}
                </tr>
            </thead>
            <tbody>
                {data.length === 0 ? (
                    <tr>
                        <td colSpan={COLUMNS.length}>No users found</td>
                    </tr>
                ) : (
                  rows.map(aRow => {
                    return <tr key={aRow.id}> {COLUMNS.map(aCol => <td key={aCol.key}>{aRow[aCol.key]}</td>)}</tr>
                  })
                )}
            </tbody>
        </table>
    )
}

export default TableRows;
