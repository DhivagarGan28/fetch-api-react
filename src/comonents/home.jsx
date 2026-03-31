import React, { useEffect, useState } from "react";
import "./home.css";

const Home = () => {
  const [result, setResult] = useState([]);
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((json) => setResult(json));
  }, []);

  const deleteitems = (id) => {
    setResult(result.filter((res) => res.id != id));
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = result.slice(indexOfFirstItem, indexOfLastItem);
  const pagesPerGroup = 10;
  const totalPages = Math.ceil(result.length / itemsPerPage);
  const currentGroup = Math.ceil(currentPage / pagesPerGroup);

  const startPage = (currentGroup - 1) * pagesPerGroup + 1;
  const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages);

  const pageNumbers = [];

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }
  return (
    <>
    <div className="container">
    <h3 className="main pt-5">Fetch API</h3>
    <div>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th style={{'width':'5%'}}>ID</th>
            <th>Title</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((items) => (
            <tr key={items.id}>
              <td style={{'width':'20px'}}>{items.id}</td>
              <td>{items.title}</td>
              <td>
                <button onClick={() => deleteitems(items.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="conatianer d-flex p-4" style={{'width':'50%', 'margin':'auto', 'text-algin':'center'}}>
        <span className='cursor' onClick={() => setCurrentPage(startPage - 1)}
          disabled={startPage === 1}>
          Prev
        </span>

        {pageNumbers.map((page) => (
          <span className="cursor"
            key={page}
            onClick={() => setCurrentPage(page)}
            style={{
              fontWeight: currentPage === page ? "bold" : "normal"
            }}
          >
            {page}
          </span>
        ))}

        <span className="cursor"
          onClick={() => setCurrentPage(endPage + 1)}
          disabled={endPage === totalPages}>
          Next
        </span>
      </div>

    </div>
      
    </>
  );
};

export default Home;
