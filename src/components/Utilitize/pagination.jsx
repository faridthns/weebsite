import React from 'react'

const Pagination = ({ page, lastPage, setPage }) => {

  const scrollTop = () => {
    scrollTo({
      behavior: "smooth",
      top: 0
    })
  }

  const handleNextPage = () => {
    if (page == lastPage) return
    setPage((prevState) => prevState + 1)
    scrollTop()
  }

  const handlePrevPage = () => {
    if (page == 1) return

    setPage((prevState) => prevState - 1)
    scrollTop()
  }

  return (
    <div className='flex justify-center items-center py-4 px-2 gap-4 text-mine-primary md:text-2xl text-sm'>
      <button className='transition-all hover:text-mine-accent' onClick={handlePrevPage}>Prev</button>
      <p>{page} of {lastPage}</p>
      <button className='transition-all hover:text-mine-accent' onClick={handleNextPage}>Next</button>
    </div>
  )
}

export default Pagination