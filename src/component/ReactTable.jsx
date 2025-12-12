import React, { useState, useEffect, CSSProperties  } from "react";
import AxiosService from "../service/AxiosService";
import ApiRoutes from "../utils/ApiRoutes";
import toast from "react-hot-toast";
import Table from "react-bootstrap/Table";
import Pagination from "react-bootstrap/Pagination";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

function ReactTable() {
  const [tableItems, setTableItems] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [pageNo, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("productName");
  const [order, setOrder] = useState("asc");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  let [color, setColor] = useState("#ffffff");

  async function getTableData() {
    setLoading(true);
    try {
      let response = await AxiosService.get(ApiRoutes.GET_TABLE.path, {
        params: {
          pageNo,
          limit: 5,
          sortBy,
          order,
          search,
        },
      });

      const { message, items, total, page, pages } = response.data;
      toast.success(message);
      setTableItems(items);
      setTotalPages(total);
      setTotalPage(pages);
    } catch (error) {
      toast.error(error.message || "Internal Server Error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTableData();
  }, [pageNo, sortBy, order, search]);
  return (
    <>
      {loading ? (
        <ClipLoader
          color={color}
          loading={loading}
          cssOverride={override}
          size={30}
          aria-label="Loading Spinner"
          data-testid="loader"
        />
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Product Material</th>
              <th>Product Description</th>
              <th>Product</th>
              <th>Department</th>
              <th>Price</th>
              <th>ISBN</th>
            </tr>
          </thead>
          <tbody>
            {tableItems.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{item._id}</td>
                  <td>{item.productName}</td>
                  <td>{item.productMaterial}</td>
                  <td>{item.productDescription}</td>
                  <td>{item.product}</td>
                  <td>{item.department}</td>
                  <td>{item.price}</td>
                  <td>{item.isbn}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}

      <Pagination>
        <Pagination.First onClick={() => setPage(1)} disabled={pageNo === 1} />
        <Pagination.Prev
          onClick={() => setPage(pageNo - 1)}
          disabled={pageNo === 1}
        />

        {[...Array(totalPage)].map((_, index) => (
          <Pagination.Item
            key={index}
            active={pageNo === index + 1}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}

        <Pagination.Next
          onClick={() => setPage(pageNo + 1)}
          disabled={pageNo === totalPage}
        />
        <Pagination.Last
          onClick={() => setPage(totalPage)}
          disabled={pageNo === totalPage}
        />
      </Pagination>
    </>
  );
}

export default ReactTable;
