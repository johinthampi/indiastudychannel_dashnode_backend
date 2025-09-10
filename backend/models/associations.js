const State = require("./state.model");
const University = require("./universities.model");
const College = require("./college.model");
const ForumComment = require("./forumComment.model");

const Course = require("./course.model");
const CourseType = require("./courseType.model");
const CourseLevel = require("./courseLevel.model");
const CourseStream = require("./courseStream.model");
const CourseGroup = require("./courseGroup.model");
const Job = require("./job.model");
const JobCategory = require("./jobCategory.model");
const JobCategoryMap = require("./jobCategoryMap");
const Post = require("./ForumPost.model");
const ForumCategory = require("./forumCategory.model");
const userModel = require("./user.model");
const Review = require("./collegeReviews.model");
const Cities = require("./cities.model");
const Country = require("./Country.model");
const CourseCollege = require("./courseStreamCollege.model");
const CourseStreamGroup = require("./CourseStreamGroup.model");
const UniversityComment = require("./universityComment.model");
const UniversityAnnouncements = require("./universityAnnouncements.model");
const UniversityAnnouncementCategories = require("./universityAnnouncementCategories.model");
const AnnouncementComments = require("./universityAnnouncementComments");

College.belongsTo(userModel, { foreignKey: "user_id", as: "author" });
userModel.hasMany(College, { foreignKey: "user_id", as: "colleges" });

Course.belongsTo(userModel, { foreignKey: "user_id", as: "author" });
userModel.hasMany(Course, { foreignKey: "user_id", as: "courses" });

University.belongsTo(userModel, {
  foreignKey: "user_id",
  as: "author", // You can customize the alias
});

userModel.hasMany(University, {
  foreignKey: "user_id",
  as: "universities",
});

// Each College belongs to a State
College.belongsTo(State, { foreignKey: "state_id", as: "state" });
State.hasMany(College, { foreignKey: "state_id", as: "colleges" });

//relation between course and grooup
CourseGroup.hasMany(Course, { foreignKey: "Course_Group_Id", as: "courses" });
Course.belongsTo(CourseGroup, { foreignKey: "Course_Group_Id", as: "group" });

// Define relationships
University.belongsTo(State, { foreignKey: "state_id" });
State.hasMany(University, { foreignKey: "state_id" });

College.belongsTo(University, { foreignKey: "university_id" });
University.hasMany(College, { foreignKey: "university_id" });

// New - Courses and their relationships
Course.belongsTo(CourseStream, { foreignKey: "CourseStreamId" });
CourseStream.hasMany(Course, { foreignKey: "CourseStreamId" });

Course.belongsTo(CourseLevel, { foreignKey: "Course_Level_Id" });
CourseLevel.hasMany(Course, { foreignKey: "Course_Level_Id" });

//Optional: if you're planning to add CourseType or categories later
Course.belongsTo(CourseType, { foreignKey: "CourseType_Id" });
CourseType.hasMany(Course, { foreignKey: "CourseType_Id" });

// User has many Forum Categories
userModel.hasMany(ForumCategory, {
  foreignKey: "user_id",
  as: "forumCategories",
});
ForumCategory.belongsTo(userModel, {
  foreignKey: "user_id",
  as: "creator",
});

// Category has many Posts
ForumCategory.hasMany(Post, {
  foreignKey: "categories_id",
  as: "posts",
});
Post.belongsTo(ForumCategory, {
  foreignKey: "categories_id",
  as: "category",
});

// User has many Posts
userModel.hasMany(Post, {
  foreignKey: "user_id",
  as: "posts",
});
Post.belongsTo(userModel, {
  foreignKey: "user_id",
  as: "author",
});

// comments
Post.hasMany(ForumComment, { foreignKey: "post_id", as: "comments" });
ForumComment.belongsTo(Post, { foreignKey: "post_id", as: "post" });

userModel.hasMany(ForumComment, { foreignKey: "user_id", as: "comments" });
ForumComment.belongsTo(userModel, { foreignKey: "user_id", as: "author" });

// Add these instead:
CourseStream.belongsToMany(CourseGroup, {
  through: CourseStreamGroup,
  foreignKey: "CourseStreamId",
  otherKey: "CourseGroupId",
  as: "groups",
});

CourseGroup.belongsToMany(CourseStream, {
  through: CourseStreamGroup,
  foreignKey: "CourseGroupId",
  otherKey: "CourseStreamId",
  as: "streams",
});

Review.belongsTo(College, { foreignKey: "collegeId", as: "college" });
Review.belongsTo(userModel, { foreignKey: "user_id", as: "author" });
College.hasMany(Review, { foreignKey: "collegeId", as: "reviews" });
userModel.hasMany(Review, { foreignKey: "user_id", as: "reviews" });

// College belongs to a City
College.belongsTo(Cities, {
  foreignKey: "city_id",
  as: "city", // This lets you access the city data as college.city
});

// A City can have many Colleges
Cities.hasMany(College, {
  foreignKey: "city_id",
  as: "college", // This lets you access all colleges in a city as city.colleges
});

College.belongsTo(Country, {
  foreignKey: "country_id",
  as: "country",
});

Country.hasMany(College, {
  foreignKey: "country_id",
  as: "college",
});

// Keep only the many-to-many association:
Course.belongsToMany(College, {
  through: CourseCollege,
  foreignKey: "CourseId",
  otherKey: "CollegeId",
  as: "colleges",
});

College.belongsToMany(Course, {
  through: CourseCollege,
  foreignKey: "CollegeId",
  otherKey: "CourseId",
  as: "courses",
});

CourseStream.belongsToMany(College, {
  through: CourseCollege,
  foreignKey: "CourseStreamId",
  otherKey: "CollegeId",
  as: "colleges",
});

College.belongsToMany(CourseStream, {
  through: CourseCollege,
  foreignKey: "CollegeId",
  otherKey: "CourseStreamId",
  as: "streams",
});

Cities.belongsTo(State, { foreignKey: "state_id", as: "state" });
State.hasMany(Cities, { foreignKey: "state_id", as: "cities" });
Cities.belongsTo(Country, { foreignKey: "country_id", as: "country" });
Country.hasMany(Cities, { foreignKey: "country_id", as: "cities" });
State.belongsTo(Country, { foreignKey: "country_id", as: "country" });
Country.hasMany(State, { foreignKey: "country_id", as: "states" });

University.belongsTo(Cities, {
  foreignKey: "city_id",
  as: "city",
});

Cities.hasMany(University, {
  foreignKey: "city_id",
  as: "universities",
});

University.belongsTo(Country, {
  foreignKey: "country_id",
  as: "country",
});

Country.hasMany(University, {
  foreignKey: "country_id",
  as: "universities",
});

// for university comment
University.hasMany(UniversityComment, {
  foreignKey: "university_id",
  as: "comments",
});
UniversityComment.belongsTo(University, {
  foreignKey: "university_id",
  as: "university",
});

userModel.hasMany(UniversityComment, {
  foreignKey: "user_id",
  as: "universityComments",
});
UniversityComment.belongsTo(userModel, {
  foreignKey: "user_id",
  as: "author",
});

// University has many Announcements
University.hasMany(UniversityAnnouncements, {
  foreignKey: "university_id",
  as: "announcements",
});
UniversityAnnouncements.belongsTo(University, {
  foreignKey: "university_id",
  as: "university",
});
// User has many Announcements
userModel.hasMany(UniversityAnnouncements, {
  foreignKey: "user_id",
  as: "universityAnnouncements",
});
UniversityAnnouncements.belongsTo(userModel, {
  foreignKey: "user_id",
  as: "author",
});
// Category has many Announcements
UniversityAnnouncementCategories.hasMany(UniversityAnnouncements, {
  foreignKey: "category_id",
  as: "announcements",
});
UniversityAnnouncements.belongsTo(UniversityAnnouncementCategories, {
  foreignKey: "category_id",
  as: "category",
});

// Optional (Only if you want category -> announcement_id relationship from category model)
// UniversityAnnouncements.hasOne(UniversityAnnouncementCategories, {
//   foreignKey: "announcement_id",
//   as: "categoryDetail"
// });

//university announcements comments
UniversityAnnouncements.hasMany(AnnouncementComments, {
  foreignKey: "announcement_id",
  as: "comments",
  onDelete: "CASCADE", // ✅ Required for automatic deletion
  hooks: true,
});
AnnouncementComments.belongsTo(UniversityAnnouncements, {
  foreignKey: "announcement_id",
  as: "announcement",
});

userModel.hasMany(AnnouncementComments, { foreignKey: "user_id" });
AnnouncementComments.belongsTo(userModel, {
  foreignKey: "user_id",
  as: "author",
});

//job
Job.belongsTo(State, { foreignKey: "state_id", as: "state" });
State.hasMany(Job, { foreignKey: "state_id", as: "jobs" });
// Job belongs to JobCategory
// Job.belongsTo(JobCategory, { foreignKey: "job_category_id" });
// JobCategory.hasMany(Job, { foreignKey: "job_category_id" });
// Correct many-to-many association setup
Job.belongsToMany(JobCategory, {
  through: JobCategoryMap,
  foreignKey: "job_id",
  otherKey: "category_id",
  as: "categories",
});

JobCategory.belongsToMany(Job, {
  through: JobCategoryMap,
  foreignKey: "category_id",
  otherKey: "job_id",
  as: "jobs",
});

// Also define direct relationships for the mapping model
JobCategoryMap.belongsTo(Job, { foreignKey: "job_id" });
JobCategoryMap.belongsTo(JobCategory, { foreignKey: "category_id" });

Job.belongsTo(userModel, { foreignKey: "user_id", as: "author" });
userModel.hasMany(Job, {
  foreignKey: "user_id",
  as: "jobs",
});

// City association
Job.belongsTo(Cities, {
  foreignKey: "city_id",
  as: "city",
});
Cities.hasMany(Job, {
  foreignKey: "city_id",
  as: "jobs",
});

// Country association
Job.belongsTo(Country, {
  foreignKey: "country_id",
  as: "country",
});
Country.hasMany(Job, {
  foreignKey: "country_id",
  as: "jobs",
});

module.exports = {
  State,
  University,
  College,
  Course,
  CourseStream,
  CourseGroup,
  CourseLevel,
  CourseType,
  Job,
  JobCategory,
  JobCategoryMap,
  userModel,
  Post,
  ForumCategory,
  ForumComment,
  Review,
  Cities,
  Country,
  CourseCollege,
  CourseStreamGroup,
  UniversityComment,
  UniversityAnnouncements,
  UniversityAnnouncementCategories,
  AnnouncementComments,
};
