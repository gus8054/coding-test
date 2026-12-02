#include <bits/stdc++.h>
using namespace std;

int main() {
    int score;
    cin >> score;
    string grade = score == 100 ? "pass" : "failure";
    cout << grade;
    return 0;
}