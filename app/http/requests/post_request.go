package requests

import "github.com/samehelhawary/golara-framework/validation"

// PostRequest validates a new post.
type PostRequest struct {
	Title string `json:"title"`
	Body  string `json:"body"`
}

// Rules returns the validation rules that apply to the request.
func (r *PostRequest) Rules() validation.Rules {
	return validation.Rules{
		"title": "required|string|max:120",
		"body":  "required|string|min:20|max:5000",
	}
}
