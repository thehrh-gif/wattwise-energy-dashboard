import {
    LayoutDashboard,
    Users,
    ChartColumn,
    Calculator,
    Info,
    Zap
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Analytics",
            icon: ChartColumn
        },
        {
            name: "Consumers",
            icon: Users
        },
        {
            name: "Bill Calculator",
            icon: Calculator
        },
        {
            name: "About",
            icon: Info
        }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <Zap size={30} />
                <h2>WattWise</h2>
            </div>

            <p className="menu-heading">
                MAIN MENU
            </p>

            <nav className="sidebar-menu">

                {menuItems.map(item => {

                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className={
                                activePage === item.name
                                    ? "nav-item active"
                                    : "nav-item"
                            }
                            onClick={() => setActivePage(item.name)}
                            aria-current={
                                activePage === item.name
                                    ? "page"
                                    : undefined
                            }
                        >

                            <Icon size={20} />

                            {item.name}

                        </button>
                    );
                })}

            </nav>

            <div className="sidebar-footer">
                <p>WattWise v1.0</p>
                <small>Energy Management System</small>
            </div>

        </aside>
    );
}

export default Sidebar;