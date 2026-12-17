package controllers

import (
	"github.com/samehelhawary/golara-framework/auth"
	"github.com/samehelhawary/golara-framework/bridge"
	"github.com/samehelhawary/golara-framework/bus"
	"github.com/samehelhawary/golara-framework/database/strata"
	"github.com/samehelhawary/golara-framework/http"
	"github.com/samehelhawary/golara-framework/routing"
	"github.com/samehelhawary/golara-framework/validation"

	"blog/app/http/requests"
	"blog/app/jobs"
	"blog/app/models"
)

// PostController lists, shows and writes posts.
type PostController struct{ Controller }

// Index lists the newest posts with their authors.
func (PostController) Index(c *http.Ctx) error {
	posts, err := strata.Query[*models.Post](c).
		With("user").
		Latest().
		Limit(20).
		Get(c)
	if err != nil {
		return err
	}
	return bridge.Render(c, "Posts/Index", bridge.Props{"posts": posts})
}

// Show displays one post.
func (PostController) Show(c *http.Ctx) error {
	post, err := strata.Query[*models.Post](c).
		With("user").
		FindOrFail(c, c.Param("post"))
	if err != nil {
		return err
	}
	return bridge.Render(c, "Posts/Show", bridge.Props{"post": post})
}

// Create shows the form for a new post.
func (PostController) Create(c *http.Ctx) error {
	return bridge.Render(c, "Posts/Create", nil)
}

// Store saves the post and queues its publishing.
func (PostController) Store(c *http.Ctx) error {
	req, err := validation.Validated[requests.PostRequest](c)
	if err != nil {
		return err
	}
	user, _ := auth.UserAs[*models.User](c)
	post := &models.Post{UserID: user.ID, Title: req.Title, Body: req.Body}
	if err := strata.Save(c, post); err != nil {
		return err
	}
	if err := bus.Dispatch(c, jobs.PublishPost{PostID: post.ID}); err != nil {
		return err
	}
	return routing.Redirect(c).Route("posts.index").
		With("status", "Your post is being published.").
		Send()
}
