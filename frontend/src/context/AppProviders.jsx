import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./CartContext";
import { SocketProvider } from "./SocketContext";
import { ToastProvider } from "./ToastContext";

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <SocketProvider>
        <CartProvider>
          <ToastProvider>{children}</ToastProvider>
        </CartProvider>
      </SocketProvider>
    </AuthProvider>
  );
}
