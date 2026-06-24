import { createContext, useContext } from 'react';
import { useCookies } from 'react-cookie';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
	const [cookies, setCookie, removeCookie] = useCookies(['usercookie', 'cookiesdata']);

	const isUserLoggedIn = Boolean(cookies.usercookie);
	const isAdminLoggedIn = Boolean(cookies.cookiesdata);

	const logoutUser = () => removeCookie('usercookie');
	const logoutAdmin = () => removeCookie('cookiesdata');

	return (
		<AuthContext.Provider
			value={{
				userEmail: cookies.usercookie,
				adminUsername: cookies.cookiesdata,
				isUserLoggedIn,
				isAdminLoggedIn,
				setCookie,
				logoutUser,
				logoutAdmin,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => useContext(AuthContext);
