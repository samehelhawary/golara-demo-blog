// Package seeders holds the application's database seeders. "db:seed"
// runs DatabaseSeeder.
package seeders

import (
	"context"
	"time"

	"github.com/samehelhawary/golara-framework/database/seed"

	"blog/database/factories"
)

func init() { seed.Register("DatabaseSeeder", DatabaseSeeder{}) }

// DatabaseSeeder seeds the application's database.
type DatabaseSeeder struct{}

var posts = []struct{ author, email, title, body string }{
	{"Maya Chen", "maya@example.com", "Shipping a Go monolith in a weekend",
		"One binary, SQLite in development and Postgres in production. The first deploy took eleven minutes, most of them DNS."},
	{"Omar Haddad", "omar@example.com", "Typed queries without reflection",
		"Generics turn a misspelt column into a compile error. Here is a short tour of the query builder and the code it generates."},
	{"Lena Fischer", "lena@example.com", "Background jobs that survive a restart",
		"Queued jobs, retries with backoff and a failed-jobs table: the habits you know, on the workers you already run."},
}

// Run seeds the database.
func (DatabaseSeeder) Run(ctx context.Context) error {
	for i, p := range posts {
		user, err := factories.UserFactory.CreateOne(ctx, map[string]any{
			"name": p.author, "email": p.email,
		})
		if err != nil {
			return err
		}
		at := time.Now().Add(-time.Duration(3-i) * 26 * time.Hour)
		_, err = factories.PostFactory.CreateOne(ctx, map[string]any{
			"user_id": user.ID, "title": p.title, "body": p.body,
			"published_at": at, "created_at": at,
		})
		if err != nil {
			return err
		}
	}
	return nil
}
