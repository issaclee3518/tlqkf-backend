const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, '할일 제목은 필수입니다.'],
    trim: true,
    maxlength: [100, '할일 제목은 100자를 초과할 수 없습니다.']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, '할일 설명은 500자를 초과할 수 없습니다.']
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date,
    default: null
  },
  category: {
    type: String,
    trim: true,
    default: '일반'
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// 할일 제목으로 검색할 수 있도록 인덱스 추가
todoSchema.index({ title: 'text', description: 'text' });

// 할일 완료 상태별로 정렬할 수 있도록 가상 필드 추가
todoSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate) return false;
  return !this.completed && new Date() > this.dueDate;
});

// JSON 변환 시 가상 필드 포함
todoSchema.set('toJSON', { virtuals: true });
todoSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Todo', todoSchema);
