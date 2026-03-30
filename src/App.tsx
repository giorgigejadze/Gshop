import React, { Component } from 'react';
import './App.css';
import styled from 'styled-components';
import shoppingImage from './components/images/shopping-cart.png';
import buttonImage from './components/images/magnifying-glass-solid.svg'



function App() {
  return (
    <div className="App">
      <Face>
        <Logo>
          <Reload>
            Gshop
          </Reload>
        </Logo>
        <Search>
            <a href="../cart/cart.html" >
              <SercCart src={shoppingImage} alt="shopCart" />
            </a>
            <SearchVell type="search" name="serch" />
            <SerchImg type="submit" >
                <img src={buttonImage} alt="search" />
            </SerchImg>
        </Search>
      </Face>

      <Help>
        <NavMenu>
            <li><a className="nme" href="index.html">Home</a></li>
            <li><a className="nme"  href="about/about.html">About</a></li>
            <li><a className="nme"  href="../products/index.html">Clothes</a></li>
            <li><a className="nme scrool-link" /* onclick="scrollToBottom()" */  href="#">Contact</a></li>
            <li id="auth-link"><a className="nme"  href="logIn/sing.html">Sign in</a></li>
        </NavMenu>
      </Help>
    </div>
  );
}

const Face = styled.div`
  background-color: rgba(65, 65, 65, 0.788);
  box-shadow: inset 0px 0px 20px 4px rgb(86, 85, 85);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: #222;
  color: white;
`
const Logo = styled.h1`
  color: white;
  margin: 0;
  padding-left: 15px;
  cursor: pointer;
`

const Search = styled.div`
  display: flex;
  font-size: 16px;
`

const Reload = styled.a`
  color: white;
`

const SercCart = styled.img`
  width: 30px;
  margin-right: 5px;
  cursor: pointer;
  filter: brightness(0) invert(1);
`

const SerchImg = styled.button`
  border-radius: 10px;
  background: rgba(48, 47, 47, 0.83);
  color: white;
  padding: 8px;
  margin-left: 3px;
  cursor: pointer;
  width: 37px;
  height: 35px;
`

const SearchVell = styled.input`
  border-radius: 20px;
  padding: 5px;
  border: 1px solid rgb(57, 57, 57);
  background: rgba(23, 10, 10, 0.83);
  color: white;
  font-size: 16px;
  width: 250px;
`





const Help = styled.div`
  display: flex;
  margin-top: 5px;
  justify-content: center;
`
const NavMenu = styled.ul`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  width: 80%;
  left: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 6px 6px rgba(0, 0, 0, 0.5);
  padding: 10px 0px;
`

export default App;
