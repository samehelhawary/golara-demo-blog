package feature

import (
	"testing"

	"github.com/samehelhawary/golara-framework/bus"
	gtest "github.com/samehelhawary/golara-framework/testing"
	"github.com/samehelhawary/golara-framework/vite"

	"blog/app/jobs"
	"blog/app/models"
	"blog/bootstrap"
	"blog/database/factories"
)

func TestPostsAreListed(t *testing.T) {
	app := gtest.NewApp(t, bootstrap.App, gtest.RefreshDatabase())
	vite.Fake(t)
	factories.PostFactory.CreateOne(app.Context(), map[string]any{
		"title": "Hello", "user_id": newUser(t, app).ID,
	})

	app.ActingAs(newUser(t, app)).Get("/posts").AssertOk().
		AssertBridge("Posts/Index", map[string]any{"posts.0.title": "Hello"})
}

func TestWritingAPostQueuesItsPublishing(t *testing.T) {
	app := gtest.NewApp(t, bootstrap.App, gtest.RefreshDatabase())
	jobsBus := gtest.FakeBus(app)

	app.ActingAs(newUser(t, app)).Post("/posts", map[string]any{
		"title": "Hello, Golara",
		"body":  "My first post, written in Go.",
	}).AssertSessionHasNoErrors().AssertRedirect("/posts")

	app.AssertDatabaseHas("posts", map[string]any{"title": "Hello, Golara"})
	bus.AssertDispatched[jobs.PublishPost](t, jobsBus)
}

func TestAPostNeedsATitleAndABody(t *testing.T) {
	app := gtest.NewApp(t, bootstrap.App, gtest.RefreshDatabase())

	app.ActingAs(newUser(t, app)).Post("/posts", map[string]any{"body": "short"}).
		AssertSessionHasErrors([]string{"title", "body"})
	app.AssertDatabaseCount("posts", 0)
}

func newUser(t *testing.T, app *gtest.App) *models.User {
	t.Helper()
	user, err := factories.UserFactory.CreateOne(app.Context())
	if err != nil {
		t.Fatal(err)
	}
	return user
}
