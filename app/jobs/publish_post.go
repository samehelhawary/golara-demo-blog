package jobs

import (
	"context"
	"time"

	"github.com/samehelhawary/golara-framework/database/strata"
	"github.com/samehelhawary/golara-framework/log"
	"github.com/samehelhawary/golara-framework/queue"

	"blog/app/models"
)

func init() { queue.Register[PublishPost]("jobs.PublishPost") }

// PublishPost publishes a post in the background.
type PublishPost struct {
	PostID int64
}

// Handle executes the job.
func (j PublishPost) Handle(ctx context.Context) error {
	post, err := strata.FindOrFail[*models.Post](ctx, j.PostID)
	if err != nil {
		return err
	}
	now := time.Now()
	post.PublishedAt = &now
	if err := strata.Save(ctx, post); err != nil {
		return err
	}
	log.Info(ctx, "post published", "post", post.ID)
	return nil
}
