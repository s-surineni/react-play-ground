import users from './TempPlayground/data'
import TableRows from './TempPlayground/TableRows'
import type { User } from './TempPlayground/types'

interface DataTable2Props {
    data?: User[]
}

function DataTable2({ data = users }: DataTable2Props) {
    return <TableRows data={data} />
}

export default DataTable2