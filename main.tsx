import.meta.env = {"BASE_URL": "/", "DEV": true, "MODE": "development", "PROD": false, "SSR": false, "VITE_TEMPO": "true"};import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=351e4618"; const _jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/node_modules/.vite/deps/react.js?v=351e4618"; const React = __vite__cjsImport1_react.__esModule ? __vite__cjsImport1_react.default : __vite__cjsImport1_react;
import __vite__cjsImport2_reactDom_client from "/node_modules/.vite/deps/react-dom_client.js?v=351e4618"; const ReactDOM = __vite__cjsImport2_reactDom_client.__esModule ? __vite__cjsImport2_reactDom_client.default : __vite__cjsImport2_reactDom_client;
import App from "/src/App.tsx";
import "/src/index.css";
import { BrowserRouter } from "/node_modules/.vite/deps/react-router-dom.js?v=351e4618";
import Tempobook from "/src/tempobook/index.tsx";
const basename = import.meta.env.BASE_URL;
ReactDOM.createRoot(document.getElementById("root")).render(window.location.pathname?.startsWith("/tempobook") ? /*#__PURE__*/ _jsxDEV(BrowserRouter, {
    basename: basename,
    "data-tempoelementid": "tempo-20fef390-cdf5-4a20-89bb-b184ff3c660a",
    "data-tempo-hot-reload-ts": "1766384542787",
    children: /*#__PURE__*/ _jsxDEV(Tempobook, {}, void 0, false, {
        fileName: "/canvas-data/annotated/src/main.tsx",
        lineNumber: 15,
        columnNumber: 46
    }, this)
}, void 0, false, {
    fileName: "/canvas-data/annotated/src/main.tsx",
    lineNumber: 12,
    columnNumber: 56
}, this) : /*#__PURE__*/ _jsxDEV(React.StrictMode, {
    "data-tempoelementid": "tempo-9585b5ba-1767-45de-b395-f55d8aafcd9e",
    "data-tempo-hot-reload-ts": "1766384542787",
    children: /*#__PURE__*/ _jsxDEV(BrowserRouter, {
        basename: basename,
        "data-tempoelementid": "tempo-20fef390-cdf5-4a20-89bb-b184ff3c660a",
        "data-tempo-hot-reload-ts": "1766384542787",
        children: /*#__PURE__*/ _jsxDEV(App, {
            "data-tempoelementid": "tempo-db5dedcd-951e-43de-9c0c-afe77a84013d",
            "data-tempo-hot-reload-ts": "1766384542787"
        }, void 0, false, {
            fileName: "/canvas-data/annotated/src/main.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "/canvas-data/annotated/src/main.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this)
}, void 0, false, {
    fileName: "/canvas-data/annotated/src/main.tsx",
    lineNumber: 15,
    columnNumber: 78
}, this));
(function() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    // @ts-ignore
    if (window.TEMPO_DEVTOOLS_INJECT_START) return;
    // @ts-ignore
    window.TEMPO_DEVTOOLS_INJECT_START = true;
    var s = document.createElement('script');
    s.src = 'https://api.tempo.build/devtools/iife';
    s.async = true;
    s.onload = function() {
        // @ts-ignore
        if (window.TempoDevtools && typeof window.TempoDevtools.init === 'function') {
            // @ts-ignore
            window.TempoDevtools.init();
        } else {
            console.error('tempo-devtools loaded, but init() not found');
        }
    };
    s.onerror = function(err) {
        console.error('Failed to load tempo-devtools:', err);
    };
    (document.head || document.documentElement).appendChild(s);
})();

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1haW4udHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCBSZWFjdERPTSBmcm9tIFwicmVhY3QtZG9tL2NsaWVudFwiO1xuaW1wb3J0IEFwcCBmcm9tIFwiLi9BcHAudHN4XCI7XG5pbXBvcnQgXCIuL2luZGV4LmNzc1wiO1xuaW1wb3J0IHsgQnJvd3NlclJvdXRlciB9IGZyb20gXCJyZWFjdC1yb3V0ZXItZG9tXCI7XG5cbmltcG9ydCBUZW1wb2Jvb2sgZnJvbSBcIi4vdGVtcG9ib29rL2luZGV4LnRzeFwiO1xuXG5jb25zdCBiYXNlbmFtZSA9IGltcG9ydC5tZXRhLmVudi5CQVNFX1VSTDtcblxuUmVhY3RET00uY3JlYXRlUm9vdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInJvb3RcIikhKS5yZW5kZXIoXG4gIHdpbmRvdy5sb2NhdGlvbi5wYXRobmFtZT8uc3RhcnRzV2l0aChcIi90ZW1wb2Jvb2tcIikgPyA8QnJvd3NlclJvdXRlclxuICAgIGJhc2VuYW1lPXtiYXNlbmFtZX1cbiAgICBkYXRhLXRlbXBvZWxlbWVudGlkPVwidGVtcG8tMjBmZWYzOTAtY2RmNS00YTIwLTg5YmItYjE4NGZmM2M2NjBhXCJcbiAgICBkYXRhLXRlbXBvLWhvdC1yZWxvYWQtdHM9XCIxNzY2Mzg0NTQyNzg3XCI+PFRlbXBvYm9vayAvPjwvQnJvd3NlclJvdXRlcj4gOiA8UmVhY3QuU3RyaWN0TW9kZVxuICAgIGRhdGEtdGVtcG9lbGVtZW50aWQ9XCJ0ZW1wby05NTg1YjViYS0xNzY3LTQ1ZGUtYjM5NS1mNTVkOGFhZmNkOWVcIlxuICAgIGRhdGEtdGVtcG8taG90LXJlbG9hZC10cz1cIjE3NjYzODQ1NDI3ODdcIj5cbiAgICA8QnJvd3NlclJvdXRlclxuICAgICAgYmFzZW5hbWU9e2Jhc2VuYW1lfVxuICAgICAgZGF0YS10ZW1wb2VsZW1lbnRpZD1cInRlbXBvLTIwZmVmMzkwLWNkZjUtNGEyMC04OWJiLWIxODRmZjNjNjYwYVwiXG4gICAgICBkYXRhLXRlbXBvLWhvdC1yZWxvYWQtdHM9XCIxNzY2Mzg0NTQyNzg3XCI+XG4gICAgICA8QXBwXG4gICAgICAgIGRhdGEtdGVtcG9lbGVtZW50aWQ9XCJ0ZW1wby1kYjVkZWRjZC05NTFlLTQzZGUtOWMwYy1hZmU3N2E4NDAxM2RcIlxuICAgICAgICBkYXRhLXRlbXBvLWhvdC1yZWxvYWQtdHM9XCIxNzY2Mzg0NTQyNzg3XCIgLz5cbiAgICA8L0Jyb3dzZXJSb3V0ZXI+XG4gIDwvUmVhY3QuU3RyaWN0TW9kZT4sXG4pO1xuXG4oZnVuY3Rpb24oKXtcbiAgaWYgKHR5cGVvZiB3aW5kb3cgPT09J3VuZGVmaW5lZCcgfHwgdHlwZW9mIGRvY3VtZW50ID09PSAndW5kZWZpbmVkJykgcmV0dXJuO1xuXG4gIC8vIEB0cy1pZ25vcmVcbiAgaWYgKHdpbmRvdy5URU1QT19ERVZUT09MU19JTkpFQ1RfU1RBUlQpIHJldHVybjtcbiAgLy8gQHRzLWlnbm9yZVxuICB3aW5kb3cuVEVNUE9fREVWVE9PTFNfSU5KRUNUX1NUQVJUID0gdHJ1ZTtcblxuICB2YXIgcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NjcmlwdCcpOyBzLnNyYyA9ICdodHRwczovL2FwaS50ZW1wby5idWlsZC9kZXZ0b29scy9paWZlJzsgcy5hc3luYyA9IHRydWU7XG5cbiAgcy5vbmxvYWQgPSBmdW5jdGlvbigpIHtcbiAgICAvLyBAdHMtaWdub3JlXG4gICAgaWYgKHdpbmRvdy5UZW1wb0RldnRvb2xzICYmIHR5cGVvZiB3aW5kb3cuVGVtcG9EZXZ0b29scy5pbml0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAvLyBAdHMtaWdub3JlXG4gICAgICB3aW5kb3cuVGVtcG9EZXZ0b29scy5pbml0KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ3RlbXBvLWRldnRvb2xzIGxvYWRlZCwgYnV0IGluaXQoKSBub3QgZm91bmQnKTtcbiAgICB9XG4gIH07XG4gIHMub25lcnJvciA9IGZ1bmN0aW9uKGVycikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBsb2FkIHRlbXBvLWRldnRvb2xzOicsIGVycik7XG4gIH07XG5cbiAgKGRvY3VtZW50LmhlYWQgfHwgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50KS5hcHBlbmRDaGlsZChzKTtcbn0pKCk7XG5kZWNsYXJlIGdsb2JhbCB7IG5hbWVzcGFjZSBSZWFjdCB7IGludGVyZmFjZSBBdHRyaWJ1dGVzIHsgW1wiZGF0YS10ZW1wb2VsZW1lbnRpZFwiXT86IHN0cmluZzsgW1wiZGF0YS10ZW1wby1ob3QtcmVsb2FkLXRzXCJdPzogc3RyaW5nOyB9IH0gfSJdLCJuYW1lcyI6WyJSZWFjdCIsIlJlYWN0RE9NIiwiQXBwIiwiQnJvd3NlclJvdXRlciIsIlRlbXBvYm9vayIsImJhc2VuYW1lIiwiZW52IiwiQkFTRV9VUkwiLCJjcmVhdGVSb290IiwiZG9jdW1lbnQiLCJnZXRFbGVtZW50QnlJZCIsInJlbmRlciIsIndpbmRvdyIsImxvY2F0aW9uIiwicGF0aG5hbWUiLCJzdGFydHNXaXRoIiwiZGF0YS10ZW1wb2VsZW1lbnRpZCIsImRhdGEtdGVtcG8taG90LXJlbG9hZC10cyIsIlN0cmljdE1vZGUiLCJURU1QT19ERVZUT09MU19JTkpFQ1RfU1RBUlQiLCJzIiwiY3JlYXRlRWxlbWVudCIsInNyYyIsImFzeW5jIiwib25sb2FkIiwiVGVtcG9EZXZ0b29scyIsImluaXQiLCJjb25zb2xlIiwiZXJyb3IiLCJvbmVycm9yIiwiZXJyIiwiaGVhZCIsImRvY3VtZW50RWxlbWVudCIsImFwcGVuZENoaWxkIl0sIm1hcHBpbmdzIjoiO0FBQUEsT0FBT0EsV0FBVyxRQUFRO0FBQzFCLE9BQU9DLGNBQWMsbUJBQW1CO0FBQ3hDLE9BQU9DLFNBQVMsWUFBWTtBQUM1QixPQUFPLGNBQWM7QUFDckIsU0FBU0MsYUFBYSxRQUFRLG1CQUFtQjtBQUVqRCxPQUFPQyxlQUFlLHdCQUF3QjtBQUU5QyxNQUFNQyxXQUFXLFlBQVlDLEdBQUcsQ0FBQ0MsUUFBUTtBQUV6Q04sU0FBU08sVUFBVSxDQUFDQyxTQUFTQyxjQUFjLENBQUMsU0FBVUMsTUFBTSxDQUMxREMsT0FBT0MsUUFBUSxDQUFDQyxRQUFRLEVBQUVDLFdBQVcsOEJBQWdCLFFBQUNaO0lBQ3BERSxVQUFVQTtJQUNWVyx1QkFBb0I7SUFDcEJDLDRCQUF5QjtjQUFnQixjQUFBLFFBQUNiOzs7Ozs7Ozs7eUJBQStCLFFBQUNKLE1BQU1rQixVQUFVO0lBQzFGRix1QkFBb0I7SUFDcEJDLDRCQUF5QjtjQUN6QixjQUFBLFFBQUNkO1FBQ0NFLFVBQVVBO1FBQ1ZXLHVCQUFvQjtRQUNwQkMsNEJBQXlCO2tCQUN6QixjQUFBLFFBQUNmO1lBQ0NjLHVCQUFvQjtZQUNwQkMsNEJBQXlCOzs7Ozs7Ozs7Ozs7Ozs7O0FBS2hDLENBQUE7SUFDQyxJQUFJLE9BQU9MLFdBQVUsZUFBZSxPQUFPSCxhQUFhLGFBQWE7SUFFckUsYUFBYTtJQUNiLElBQUlHLE9BQU9PLDJCQUEyQixFQUFFO0lBQ3hDLGFBQWE7SUFDYlAsT0FBT08sMkJBQTJCLEdBQUc7SUFFckMsSUFBSUMsSUFBSVgsU0FBU1ksYUFBYSxDQUFDO0lBQVdELEVBQUVFLEdBQUcsR0FBRztJQUF5Q0YsRUFBRUcsS0FBSyxHQUFHO0lBRXJHSCxFQUFFSSxNQUFNLEdBQUc7UUFDVCxhQUFhO1FBQ2IsSUFBSVosT0FBT2EsYUFBYSxJQUFJLE9BQU9iLE9BQU9hLGFBQWEsQ0FBQ0MsSUFBSSxLQUFLLFlBQVk7WUFDM0UsYUFBYTtZQUNiZCxPQUFPYSxhQUFhLENBQUNDLElBQUk7UUFDM0IsT0FBTztZQUNMQyxRQUFRQyxLQUFLLENBQUM7UUFDaEI7SUFDRjtJQUNBUixFQUFFUyxPQUFPLEdBQUcsU0FBU0MsR0FBRztRQUN0QkgsUUFBUUMsS0FBSyxDQUFDLGtDQUFrQ0U7SUFDbEQ7SUFFQ3JCLENBQUFBLFNBQVNzQixJQUFJLElBQUl0QixTQUFTdUIsZUFBZSxBQUFELEVBQUdDLFdBQVcsQ0FBQ2I7QUFDMUQsQ0FBQSJ9