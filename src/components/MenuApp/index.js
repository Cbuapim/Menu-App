import React from "react"
import Menu from "../Menu"

const MenuApp = ({ data }) => {
  return (
    <div className="menu-app">
      <header className="wine-header">
        <h1>The Wine Cellar</h1>
        <p>Curated selections from the world's finest regions</p>
      </header>
      {data.map((menu) => (
        <Menu
          key={menu.menuName}
          menuName={menu.menuName}
          menuItems={menu.menuItems}
        />
      ))}
    </div>
  )
}

export default MenuApp
