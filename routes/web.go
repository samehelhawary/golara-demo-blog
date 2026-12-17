// Package routes registers the application's routes and console
// commands: the source framework's routes/*.php.
package routes

import (
	"io/fs"
	"path/filepath"

	"github.com/samehelhawary/golara-framework/bridge"
	"github.com/samehelhawary/golara-framework/errors"
	"github.com/samehelhawary/golara-framework/http"
	"github.com/samehelhawary/golara-framework/routing"
	"github.com/samehelhawary/golara-framework/vite"

	"blog/app/http/controllers"
	"blog/app/http/middleware"
)

// Web registers the web routes: the source framework's routes/web.php.
// They run with the "web" middleware group (sessions, cookies, CSRF).
func Web(r *routing.Router) {
	// A single-page application: its pages are the components in
	// resources/js/Pages, which bridge.Render names.
	r.Group(func(r *routing.Router) {
		r.Get("/", func(c *http.Ctx) error {
			return bridge.Render(c, "Welcome", nil)
		}).As("home")

		r.Get("/dashboard", func(c *http.Ctx) error {
			return bridge.Render(c, "Dashboard", nil)
		}).Middleware("auth", "verified").As("dashboard")

		r.Group(func(r *routing.Router) {
			r.Get("/profile", controllers.ProfileController{}.Edit).As("profile.edit")
			r.Patch("/profile", controllers.ProfileController{}.Update).As("profile.update")
			r.Delete("/profile", controllers.ProfileController{}.Destroy).As("profile.destroy")
		}, routing.Middleware("auth"))

		r.Group(func(r *routing.Router) {
			r.Get("/posts", controllers.PostController{}.Index).As("posts.index")
			r.Get("/posts/create", controllers.PostController{}.Create).As("posts.create")
			r.Post("/posts", controllers.PostController{}.Store).As("posts.store")
			r.Get("/posts/{post}", controllers.PostController{}.Show).As("posts.show")
		}, routing.Middleware("auth", "verified"))

		Auth(r)
	}, routing.Middleware(middleware.HandleBridgeRequests))

	// The frontend assets "npm run build" writes to public/build. In
	// production a web server or CDN usually serves them instead.
	r.WithoutMiddleware("web").Get("/build/{path}", func(c *http.Ctx) error {
		p := c.Param("path")
		if !fs.ValidPath(p) {
			return errors.Abort(404)
		}
		return c.File(filepath.Join(vite.Default().Config().PublicPath, "build", filepath.FromSlash(p)))
	}).Where("path", ".*")
}
