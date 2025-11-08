const lfu = (pageSequence, frames) => {
    let n = pageSequence.length;
    let memory = [];
    let frequency = {};
    let pageFaults = 0;
    let steps = [];
    for (let i = 0; i < n; i++) {
        let page = pageSequence[i];
        if (frequency[page]) {
            frequency[page] = frequency[page] + 1;
            
        } else {
            frequency[page] = 1;
            
        }
        if (!memory.includes(page)) {
            if (memory.length < frames) {
                memory.push(page);
            } else {
                let leastUsed = memory[0];
                for (let j = 1; j < memory.length; j++) {
                    let currentPage = memory[j];
                    if (frequency[currentPage] < frequency[leastUsed]
                    ){
                        leastUsed = memory[j];
                    }
                }
                const index = memory.indexOf(leastUsed);
                memory[index] = page;
            }
               pageFaults++;
              
        }
          steps.push({
                    memory: [...memory],
                    currentPage: page,
                    frequencies: { ...frequency },
                    pageFaults,
                });
    }
    const hits = n - pageFaults;
    const Ratio = (hits/n * 100).toFixed(2) + "%";
    const finalMemory = [...memory];
    return { steps, pageFaults , hits, Ratio, finalMemory};

}
export default lfu;
