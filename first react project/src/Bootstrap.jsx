function Bootstrap() {
  return (
    <>
      {/* Tables */}
      <table className="table table-primary">
        <tbody>
          <tr>
            <td>Primary Row</td>
          </tr>
        </tbody>
      </table>

      <table className="table table-secondary">
        <tbody>
          <tr>
            <td>Secondary Row</td>
          </tr>
        </tbody>
      </table>

      {/* Cells inside a valid table */}
      <table className="table">
        <tbody>
          <tr>
            <td className="table-primary">...</td>
            <td className="table-secondary">...</td>
            <td className="table-success">...</td>
            <td className="table-danger">...</td>
            <td className="table-warning">...</td>
            <td className="table-info">...</td>
            <td className="table-light">...</td>
            <td className="table-dark">...</td>
          </tr>
        </tbody>
      </table>

      {/* Dropdown Light */}
      <div className="dropdown" data-bs-theme="light">
        <button
          className="btn btn-secondary dropdown-toggle"
          type="button"
          id="dropdownMenuButtonLight"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Default dropdown
        </button>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButtonLight">
          <li>
            <a className="dropdown-item active" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Another action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Separated link
            </a>
          </li>
        </ul>
      </div>

      {/* Dropdown Dark */}
      <div className="dropdown" data-bs-theme="dark">
        <button
          className="btn btn-secondary dropdown-toggle"
          type="button"
          id="dropdownMenuButtonDark"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Dark dropdown
        </button>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButtonDark">
          <li>
            <a className="dropdown-item active" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Another action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Separated link
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Bootstrap;
