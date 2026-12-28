import styled from "styled-components";

export const NavbarHeaderContainerStyles = styled.header`
  width: 100%;
  min-height: 90px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Fira Code';
  font-weight: 300;
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(10px);
  background-color: rgba(20, 22, 26, 0.92);

  @media (max-width: 768px) {
    min-height: 80px;
  }
`

export const NavbarHeaderInnerStyles = styled.div`
  width: 100%;
  max-width: var(--layout-max-width);
  margin: 0 auto;
  padding: 0 var(--layout-gutter);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;

  @media (max-width: 768px) {
    justify-content: space-between;
  }
`

export const NavbarHeaderListStyles = styled.ul`
  width: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    position: absolute;
    top: 100%;
    left: ${props => props.isOpenMenu ? '0' : '-100%'};
    width: 100%;
    background-color: #14161a;
    padding: 20px var(--layout-gutter) 28px;
    gap: 8px;
    transition: left 0.25s ease-in-out;
    border-top: 1px solid #2a2d33;
    overflow-y: auto;

    .itemSubmenu {
      display: none;
    }
  }
`

export const NavbarHeaderItemStyles = styled.li`
  min-width: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-weight: 600;
  position: relative;
  min-height: 48px;
  padding: 10px 14px;

  p {
    color: ${props => props.isActive ? '#ffffff' : '#94a3b8'};
    transition: all 0.2s ease-in-out;
    white-space: nowrap;
  }

  p:hover {
    letter-spacing: 1px;
    color: #ffffff;
  }

  .submenu_container {
    height: 100%;
    display: flex;
    align-items: center;

    ul {
      width: 300px;
      height: auto;
      background-color: #14161a;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: absolute;
      left: 50%;
      top: 100%;
      transform: translate(-50%);
      font-size: 1.1rem;
      opacity: 0;
      visibility: hidden;
      transition: all 0.2s ease-in-out;
      border-radius: 16px;
      border: 1px solid #80808070;
      padding: 10px;
    }

    li {
      width: 100%;
      padding: 14px 0px 14px 16px;

      h4:hover {
        color: #ffffff;
      }
    }
  }

  .submenu_container:hover .submenu {
    opacity: 1;
    visibility: visible;
  }
  .submenu_container:hover p {
    transition: all 0.2s ease-in-out;
    letter-spacing: 1px;
    color: #ffffff;
  }

  @media (max-width: 768px) {
    width: 100%;
    min-width: 0;
    justify-content: flex-start;
    padding: 14px 8px;
    min-height: 52px;

    p {
      color: ${props => props.isActive ? '#ffffff' : '#cbd5e1'};
      font-size: 1.2rem;
      white-space: normal;
    }

    p:hover {
      letter-spacing: 0;
      color: #ffffff;
    }
  }
`

export const ListSubmenuNavbarMobileStyles = styled.span`
  width: 100%;
  display: none;
  transition: all 0.2s ease-in-out;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    padding: 8px 8px 0;
    gap: 8px;

    .iconClose, .iconOpen {
      color: white;
      font-weight: 600;
      font-size: 1.3rem;
      margin-left: 10px;
      transition: all 0.1s ease-in-out;
    }

    .iconClose {
      display: ${props => props.isOpenSubmenu ? 'none' : 'inline-flex'};
    }

    .iconOpen {
      color: #f1f5f9;
      display: ${props => props.isOpenSubmenu ? 'inline-flex' : 'none'};
    }

    p {
      color: #d6d6d6;
      font-size: 1.2rem;
      cursor: pointer;
      font-weight: 600;
      display: flex;
      align-items: center;
      min-height: 48px;
    }

    ul {
      transition: all 0.2s ease-in-out;
      display: ${props => props.isOpenSubmenu ? 'flex' : 'none'};
      flex-direction: column;
      gap: 10px;
      padding: 8px 0 10px 14px;
    }
  }
`

export const ItemSubmenuNavbarMobileStyles = styled.li`
  width: 100%;
  padding: 10px 0;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  color: #cfcfcf;
`
