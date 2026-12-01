import fs from "node:fs";

const main = () => {
    const content = getFileContent()

    const result = content.reduce<Record<string, number>>((acc, number) => {
        let newCount = 1
        if (acc[number]) {
            newCount = acc[number] + 1
        }
        acc[number] = newCount
        return acc
    }, {})

    const sortedResult = Object.entries(result).toSorted(([_id, count], [_nextId, nextCount]) => {
        //return nextCount - count
        return count - nextCount
    })

    console.log(Number.parseInt(sortedResult[0][0]) * Number.parseInt(sortedResult[1][0]) * Number.parseInt(sortedResult[2][0]))
}

const getFileContent = (): string[] => {
    return fs.readFileSync('input.txt', 'utf8').toString().split('\n');
}

main()