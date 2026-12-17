package models

import (
	"time"

	"github.com/samehelhawary/golara-framework/database/strata"
)

// Post is a blog post. A worker publishes it after it is written.
//
//golara:model
type Post struct {
	strata.IDModel
	UserID      int64      `db:"user_id"`
	Title       string     `db:"title" fillable:""`
	Body        string     `db:"body" fillable:""`
	PublishedAt *time.Time `db:"published_at"`
	User        *User      `rel:"belongsTo"`
}
